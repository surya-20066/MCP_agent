import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.resolve(process.env.MCP_ROOT_DIR || ".", "data");
const MEMORY_FILE = path.join(DATA_DIR, "memory.json");

async function ensureDataFile() {
    try {
        await fs.mkdir(DATA_DIR, { recursive: true });
        try {
            await fs.access(MEMORY_FILE);
        } catch {
            await fs.writeFile(MEMORY_FILE, JSON.stringify({}), "utf-8");
        }
    } catch (e) {
        console.error("Error setting up memory data file", e);
    }
}

async function getMemory() {
    await ensureDataFile();
    const data = await fs.readFile(MEMORY_FILE, "utf-8");
    return JSON.parse(data);
}

async function saveMemory(data) {
    await ensureDataFile();
    await fs.writeFile(MEMORY_FILE, JSON.stringify(data, null, 2), "utf-8");
}

const server = new Server({ name: "memory-server", version: "1.0.0" }, { capabilities: { tools: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
        {
            name: "store_memory",
            description: "Save a key-value pair to memory",
            inputSchema: {
                type: "object",
                properties: {
                    key: { type: "string" },
                    value: { type: "string" }
                },
                required: ["key", "value"],
            },
        },
        {
            name: "recall_memory",
            description: "Retrieve a stored value by key",
            inputSchema: {
                type: "object",
                properties: { key: { type: "string" } },
                required: ["key"],
            },
        },
        {
            name: "list_memories",
            description: "List all stored memory keys",
            inputSchema: { type: "object", properties: {} },
        }
    ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    try {
        if (request.params.name === "store_memory") {
            const { key, value } = request.params.arguments;
            const memory = await getMemory();
            memory[key] = value;
            await saveMemory(memory);
            return { content: [{ type: "text", text: `Stored memory key: ${key}` }] };
        }
        
        if (request.params.name === "recall_memory") {
            const { key } = request.params.arguments;
            const memory = await getMemory();
            if (!(key in memory)) {
                return { content: [{ type: "text", text: `Memory key '${key}' not found.` }] };
            }
            return { content: [{ type: "text", text: memory[key] }] };
        }

        if (request.params.name === "list_memories") {
            const memory = await getMemory();
            const keys = Object.keys(memory);
            return { content: [{ type: "text", text: keys.length > 0 ? keys.join(", ") : "(no memories stored)" }] };
        }

        throw new Error("Tool not found");
    } catch (e) {
        return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
});

async function run() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Memory MCP Server running on stdio");
}

run().catch(console.error);
