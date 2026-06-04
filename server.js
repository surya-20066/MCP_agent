import express from "express";
import { WebSocketServer } from "ws";
import http from "http";
import dotenv from "dotenv";
import OpenAI from "openai";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.static(__dirname));

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: "/api/ws" });

// Setup MCP Clients
const mcpServers = [
    { name: "filesystem", script: "mcp-servers/filesystem.js" },
    { name: "calculator", script: "mcp-servers/calculator.js" },
    { name: "datetime", script: "mcp-servers/datetime.js" },
    { name: "memory", script: "mcp-servers/memory.js" }
];

const clients = new Map();
const toolClientMap = new Map();
let openaiTools = [];

async function setupMcpClients() {
    console.log("Setting up MCP clients...");
    for (const srv of mcpServers) {
        const transport = new StdioClientTransport({
            command: "node",
            args: [path.join(__dirname, srv.script)],
            env: { ...process.env, MCP_ROOT_DIR: __dirname }
        });
        const client = new Client({ name: `agent-${srv.name}`, version: "1.0.0" }, { capabilities: {} });
        await client.connect(transport);
        clients.set(srv.name, client);

        const toolsResult = await client.listTools();
        for (const tool of toolsResult.tools) {
            toolClientMap.set(tool.name, client);
            openaiTools.push({
                type: "function",
                function: {
                    name: tool.name,
                    description: tool.description,
                    parameters: tool.inputSchema
                }
            });
        }
        console.log(`Connected to MCP server: ${srv.name} (${toolsResult.tools.length} tools)`);
    }
}

setupMcpClients().catch(err => {
    console.error("Failed to setup MCP clients", err);
});

// Chat Sessions
const sessions = new Map();

wss.on("connection", (ws) => {
    console.log("New WebSocket connection");
    
    // Create new session history
    const sessionId = Date.now().toString();
    sessions.set(sessionId, [
        { role: "system", content: "You are AgentOS, a highly capable AI assistant with access to several tools. You are part of a cyberpunk-themed enterprise operations dashboard. Be concise, professional, and helpful. Always try to use tools to answer questions if they apply (e.g. calculator for math, datetime for time, filesystem to look at project files, memory to remember facts)." }
    ]);

    ws.on("message", async (messageStr) => {
        try {
            const data = JSON.parse(messageStr);
            
            if (data.type === "init") {
                const apiKey = data.apiKey || process.env.OPENAI_API_KEY;
                if (!apiKey) {
                    ws.send(JSON.stringify({ type: "error", content: "No API Key provided. Please set OPENAI_API_KEY." }));
                    return;
                }
                ws.apiKey = apiKey;
                ws.model = data.model || process.env.OPENAI_MODEL || "gpt-4o";
                ws.send(JSON.stringify({ type: "connected" }));
                return;
            }

            if (data.type === "chat") {
                if (!ws.apiKey) {
                    ws.send(JSON.stringify({ type: "error", content: "Not initialized with API key." }));
                    return;
                }

                const openai = new OpenAI({
                    apiKey: ws.apiKey
                });

                const history = sessions.get(sessionId);
                history.push({ role: "user", content: data.content });

                ws.send(JSON.stringify({ type: "thinking", status: "started" }));

                try {
                    let keepGoing = true;
                    while (keepGoing) {
                        const response = await openai.chat.completions.create({
                            model: ws.model,
                            messages: history,
                            tools: openaiTools.length > 0 ? openaiTools : undefined,
                            tool_choice: "auto",
                            max_tokens: 2048,
                        });

                        const responseMessage = response.choices[0].message;
                        history.push(responseMessage);

                        if (responseMessage.tool_calls) {
                            ws.send(JSON.stringify({ type: "thinking", status: "tool_calls", calls: responseMessage.tool_calls }));
                            
                            for (const toolCall of responseMessage.tool_calls) {
                                const toolName = toolCall.function.name;
                                const toolArgs = JSON.parse(toolCall.function.arguments);
                                
                                const mcpClient = toolClientMap.get(toolName);
                                let resultText;
                                
                                if (!mcpClient) {
                                    resultText = `Error: Tool ${toolName} not found.`;
                                } else {
                                    try {
                                        const startTime = Date.now();
                                        const result = await mcpClient.callTool({
                                            name: toolName,
                                            arguments: toolArgs
                                        });
                                        const latency = Date.now() - startTime;
                                        resultText = result.content[0].text;
                                        
                                        ws.send(JSON.stringify({ 
                                            type: "tool_result", 
                                            call_id: toolCall.id, 
                                            name: toolName, 
                                            result: resultText,
                                            latency
                                        }));
                                    } catch (e) {
                                        resultText = `Error executing tool: ${e.message}`;
                                    }
                                }
                                
                                history.push({
                                    role: "tool",
                                    tool_call_id: toolCall.id,
                                    content: resultText
                                });
                            }
                        } else {
                            keepGoing = false;
                            // Stream final response back
                            ws.send(JSON.stringify({ type: "message", role: "assistant", content: responseMessage.content }));
                        }
                    }
                } catch (e) {
                    ws.send(JSON.stringify({ type: "error", content: e.message }));
                }
            }
        } catch (e) {
            console.error("WS error:", e);
        }
    });

    ws.on("close", () => {
        sessions.delete(sessionId);
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
