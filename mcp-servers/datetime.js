import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const server = new Server({ name: "datetime-server", version: "1.0.0" }, { capabilities: { tools: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
        {
            name: "get_current_time",
            description: "Get the current time in ISO format or optionally a specific timezone",
            inputSchema: {
                type: "object",
                properties: { timezone: { type: "string", description: "Timezone string, e.g., 'America/New_York'" } },
            },
        }
    ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    try {
        if (request.params.name === "get_current_time") {
            const { timezone } = request.params.arguments || {};
            const date = new Date();
            let timeStr;
            if (timezone) {
                timeStr = date.toLocaleString("en-US", { timeZone: timezone });
            } else {
                timeStr = date.toISOString();
            }
            return { content: [{ type: "text", text: timeStr }] };
        }
        throw new Error("Tool not found");
    } catch (e) {
        return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
});

async function run() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("DateTime MCP Server running on stdio");
}

run().catch(console.error);
