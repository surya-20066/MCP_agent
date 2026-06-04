import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import fs from "fs/promises";
import path from "path";

// Restrict access to the workspace
const ROOT_DIR = path.resolve(process.env.MCP_ROOT_DIR || ".");

function isSafePath(targetPath) {
    const resolvedPath = path.resolve(ROOT_DIR, targetPath);
    return resolvedPath.startsWith(ROOT_DIR);
}

const server = new Server({ name: "filesystem-server", version: "1.0.0" }, { capabilities: { tools: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
        {
            name: "read_file",
            description: "Read the contents of a file in the workspace.",
            inputSchema: {
                type: "object",
                properties: { filePath: { type: "string", description: "Path to the file relative to workspace root" } },
                required: ["filePath"],
            },
        },
        {
            name: "list_directory",
            description: "List files and folders in a directory.",
            inputSchema: {
                type: "object",
                properties: { dirPath: { type: "string", description: "Path to directory relative to workspace root, default is '.'" } },
            },
        },
        {
            name: "write_file",
            description: "Write content to a file.",
            inputSchema: {
                type: "object",
                properties: {
                    filePath: { type: "string", description: "Path to the file relative to workspace root" },
                    content: { type: "string", description: "Content to write" }
                },
                required: ["filePath", "content"],
            },
        }
    ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    try {
        if (request.params.name === "read_file") {
            const { filePath } = request.params.arguments;
            if (!isSafePath(filePath)) throw new Error("Access denied: path outside workspace");
            const content = await fs.readFile(path.resolve(ROOT_DIR, filePath), "utf-8");
            return { content: [{ type: "text", text: content }] };
        }
        
        if (request.params.name === "list_directory") {
            const dirPath = request.params.arguments.dirPath || ".";
            if (!isSafePath(dirPath)) throw new Error("Access denied: path outside workspace");
            const files = await fs.readdir(path.resolve(ROOT_DIR, dirPath), { withFileTypes: true });
            const list = files.map(f => `${f.isDirectory() ? '[DIR]' : '[FILE]'} ${f.name}`).join('\n');
            return { content: [{ type: "text", text: list || "(empty directory)" }] };
        }

        if (request.params.name === "write_file") {
            const { filePath, content } = request.params.arguments;
            if (!isSafePath(filePath)) throw new Error("Access denied: path outside workspace");
            const fullPath = path.resolve(ROOT_DIR, filePath);
            await fs.mkdir(path.dirname(fullPath), { recursive: true });
            await fs.writeFile(fullPath, content, "utf-8");
            return { content: [{ type: "text", text: `Successfully wrote to ${filePath}` }] };
        }

        throw new Error("Tool not found");
    } catch (e) {
        return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
});

async function run() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Filesystem MCP Server running on stdio");
}

run().catch(console.error);
