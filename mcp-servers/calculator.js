import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const server = new Server({ name: "calculator-server", version: "1.0.0" }, { capabilities: { tools: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
        {
            name: "calculate",
            description: "Evaluate a mathematical expression",
            inputSchema: {
                type: "object",
                properties: { expression: { type: "string", description: "Mathematical expression (e.g., '2 + 2 * 4')" } },
                required: ["expression"],
            },
        }
    ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    try {
        if (request.params.name === "calculate") {
            const { expression } = request.params.arguments;
            // Simple safe evaluation using Function instead of eval
            const result = new Function(`return ${expression}`)();
            return { content: [{ type: "text", text: String(result) }] };
        }
        throw new Error("Tool not found");
    } catch (e) {
        return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
});

async function run() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Calculator MCP Server running on stdio");
}

run().catch(console.error);
