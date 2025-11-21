import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { capabilitiesTools, tools, toolHandlers } from "./mcp-tools.js";

async function main() {
  const server = new Server(
    {
      name: "simple-server",
      version: "1.0.0",
      capabilities: { tools: capabilitiesTools },
    },
    { tools, toolHandlers }
  );
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error("MCP server running");
}

main();
