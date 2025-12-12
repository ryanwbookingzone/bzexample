# MCP Servers

This directory contains Model Context Protocol (MCP) servers for the Financial Intelligence Platform.

## Available Servers

### 1. BookingZone AI Agent (`bookingzone-ai-agent`)
- **Type**: Node.js
- **Capabilities**: Consumer booking, Admin tasks, Voice integration.
- **Engine**: Grok + Gemini
- **Status**: Production Ready

### 2. Power BI Modeling (`powerbi-modeling-server`)
- **Type**: .NET (exe)
- **Capabilities**: Semantic model management, DAX queries, Bulk operations.
- **Status**: Installed (v0.1.8)
- **Setup**: See `mcp-servers/powerbi-modeling-server/INTEGRATION_GUIDE.md`

## Usage

To use these servers, configure your MCP client (Cursor, Claude Desktop, or Universal Agent) to point to the respective startup scripts.

