# Power BI MCP Server Setup & Troubleshooting Guide

## ✅ Configuration Complete

The Power BI Modeling MCP Server has been configured in `cursor_project_settings.json`.

## 🚀 How to Use

### Step 1: Restart Cursor

After adding the MCP configuration, you **MUST restart Cursor** for the changes to take effect.

1. Close Cursor completely
2. Reopen Cursor
3. Open this project folder

### Step 2: Verify MCP Server is Running

To check if the MCP server is active:

1. Open Cursor Command Palette (`Ctrl+Shift+P`)
2. Type "MCP: List Servers"
3. Look for **powerbi-modeling** in the list
4. Click on it to see status and logs

### Step 3: Connect to a Power BI Model

Before you can create or edit reports, you need to connect to a Power BI semantic model. You have three options:

#### Option A: Connect to Power BI Desktop (Recommended for Testing)

1. Open Power BI Desktop
2. Open or create a .pbix file
3. In Cursor chat, type:
   ```
   Connect to '[File Name]' in Power BI Desktop
   ```

Example:
```
Connect to 'Sales Analysis' in Power BI Desktop
```

#### Option B: Connect to Fabric Workspace

```
Connect to semantic model '[Semantic Model Name]' in Fabric Workspace '[Workspace Name]'
```

Example:
```
Connect to semantic model 'Ventura_Aerospace' in Fabric Workspace 'Spartan Aerospace Group'
```

#### Option C: Open from PBIP Project Files

```
Open semantic model from PBIP folder '[Path to the definition/ TMDL folder in the PBIP]'
```

Example:
```
Open semantic model from PBIP folder 'C:\Users\ryanw\Downloads\bookingzone\powerbi-projects\MyProject.SemanticModel\definition'
```

## 📝 Example Operations

Once connected, you can use natural language to create/edit reports:

### Create a New Measure
```
Create a measure called "Total Revenue" with the formula SUM(Sales[Amount])
```

### Add a New Table
```
Create a calculated table called "Date" with a date dimension from 2020 to 2025
```

### Bulk Operations
```
Add descriptions to all measures in the Sales table explaining their business logic
```

### Translate Model
```
Generate a French translation for all tables, columns, and measures
```

### Query Data
```
Run a DAX query to show top 10 customers by revenue
```

## 🔍 Troubleshooting

### Issue 1: MCP Server Not Appearing in List

**Symptoms:** "powerbi-modeling" doesn't show up in MCP: List Servers

**Solution:**
1. Verify `cursor_project_settings.json` exists in project root
2. Restart Cursor completely
3. Check file path is correct: `mcp-servers\powerbi-modeling-server\start.bat`

### Issue 2: Connection Failed to Power BI Desktop

**Symptoms:** Error messages when trying to connect

**Solutions:**
1. **Verify Power BI Desktop is running** with a file open
2. **Enable External Tools in Power BI Desktop:**
   - File → Options and settings → Options
   - Security → Enable use of external tools
   - Check "Allow downloads from Internet"
3. **Check XMLA endpoint is enabled** (Premium/PPU only for cloud)

### Issue 3: Authentication Errors with Fabric

**Symptoms:** 401 Unauthorized or authentication failures

**Solutions:**
1. **Set up Service Principal credentials** (if using Fabric):
   - Add environment variables to `cursor_project_settings.json`:
   ```json
   {
     "mcpServers": {
       "powerbi-modeling": {
         "command": "cmd.exe",
         "args": ["/c", "mcp-servers\\powerbi-modeling-server\\start.bat"],
         "env": {
           "PBI_MODELING_MCP_CLIENT_ID": "your-client-id",
           "PBI_MODELING_MCP_CLIENT_SECRET": "your-client-secret",
           "PBI_MODELING_MCP_TENANT_ID": "your-tenant-id"
         },
         "type": "stdio"
       }
     }
   }
   ```

2. **Or use Azure CLI authentication:**
   ```powershell
   az login
   ```

### Issue 4: Server Crashes or Hangs

**Solution:**
1. Check MCP server logs:
   - Command Palette → MCP: List Servers
   - Select powerbi-modeling
   - Select "Show Output"
2. Restart the MCP server:
   - Command Palette → MCP: List Servers
   - Select powerbi-modeling
   - Select "Restart Server"

### Issue 5: "No tools available" or Tools Not Showing

**Symptoms:** Cursor doesn't offer Power BI tools in suggestions

**Solutions:**
1. Make sure you're in a **chat with the AI** (not just editing files)
2. **Explicitly mention Power BI** in your message
3. Try: "List available Power BI operations"
4. Check server status in MCP: List Servers

## 🔐 Security Notes

- The server uses Azure Identity SDK for authentication
- Never share your credentials or tokens
- Use least-privilege RBAC roles
- Review all AI-generated changes before applying to production models
- Always backup models before bulk operations

## 📊 Available Tools

The Power BI MCP Server provides these operation categories:

1. **Database Operations** - Create, update, list semantic models
2. **Measure Operations** - Create, update, delete DAX measures
3. **Table Operations** - Create, update, rename tables
4. **Column Operations** - Add, modify columns
5. **Relationship Operations** - Create, manage relationships
6. **DAX Query Operations** - Execute and validate DAX
7. **Batch Operations** - Bulk updates (measures, tables, columns)
8. **Perspective Operations** - Manage perspectives
9. **Security Role Operations** - Configure row-level security
10. **Culture/Translation Operations** - Multi-language support
11. **Calculation Group Operations** - Time intelligence and calculations
12. **Export Operations** - Export to TMDL or TMSL format

## 📚 Additional Resources

- [Official GitHub Repository](https://github.com/microsoft/powerbi-modeling-mcp)
- [Demo Video](https://aka.ms/power-modeling-mcp-demo)
- [Power BI Project (PBIP) Documentation](https://learn.microsoft.com/power-bi/developer/projects/projects-dataset)
- [Troubleshooting Guide](https://github.com/microsoft/powerbi-modeling-mcp/blob/main/TROUBLESHOOTING.md)

## 🆘 Getting Help

If you're still experiencing issues:

1. **Check the MCP server output logs** (see Troubleshooting above)
2. **Verify the executable exists:**
   ```
   C:\Users\ryanw\Downloads\bookingzone\mcp-servers\powerbi-modeling-server\extension\server\powerbi-modeling-mcp.exe
   ```
3. **Test the batch file manually:**
   - Open Command Prompt
   - Navigate to: `C:\Users\ryanw\Downloads\bookingzone\mcp-servers\powerbi-modeling-server`
   - Run: `start.bat`
   - You should see the MCP server start up

4. **Check for port conflicts** - The server uses stdio (standard input/output) so shouldn't have port issues

5. **Review environment variables** - Some operations may require Fabric credentials

---

## Quick Start Checklist

- [ ] Restart Cursor after configuration
- [ ] Verify MCP server appears in MCP: List Servers
- [ ] Open Power BI Desktop with a file
- [ ] Enable External Tools in Power BI Desktop options
- [ ] Connect to the model using natural language
- [ ] Try creating a simple measure to test
- [ ] Check MCP server logs if issues occur

**Status:** Server version 0.1.8 (Public Preview)
**Mode:** `--skipconfirmation` (actions execute immediately)


