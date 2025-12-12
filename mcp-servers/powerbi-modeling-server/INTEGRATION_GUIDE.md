# Power BI Modeling MCP Server Integration

This directory contains the Power BI Modeling MCP Server, installed and ready to use.

## Integration with Cursor

To use this server in Cursor, add the following to your `cursor_project_settings.json` or global MCP settings:

```json
{
  "mcpServers": {
    "powerbi-modeling": {
      "command": "cmd.exe",
      "args": [
        "/c",
        "mcp-servers\\powerbi-modeling-server\\start.bat"
      ],
      "env": {},
      "type": "stdio"
    }
  }
}
```

## Integration with Claude Desktop

Add this to your `%APPDATA%\Claude\claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "powerbi-modeling": {
      "command": "C:\\Users\\ryanw\\Downloads\\bookingzone\\mcp-servers\\powerbi-modeling-server\\start.bat",
      "type": "stdio"
    }
  }
}
```

## Features

- **Natural Language Modeling**: Create/update measures, tables, columns.
- **DAX Queries**: Run and validate DAX.
- **Bulk Operations**: Rename multiple objects, apply descriptions.
- **Documentation**: Generate model documentation.

## Status

- **Version**: 0.1.8 (Public Preview)
- **Mode**: `--skipconfirmation` enabled (actions run immediately without prompt)

