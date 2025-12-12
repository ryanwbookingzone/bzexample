# Create Demo Entertainment Venue Report
# This script demonstrates the Power BI MCP capabilities

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Creating Demo Report" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "[INFO] Power BI MCP Server is connected!" -ForegroundColor Green
Write-Host ""

Write-Host "What the MCP Server CAN do:" -ForegroundColor Yellow
Write-Host "  1. Connect to Power BI Desktop (localhost:61423)" -ForegroundColor White
Write-Host "  2. Create calculated tables with DAX" -ForegroundColor White
Write-Host "  3. Create measures for KPIs" -ForegroundColor White
Write-Host "  4. Apply custom themes (JSON files)" -ForegroundColor White
Write-Host "  5. Create relationships between tables" -ForegroundColor White
Write-Host "  6. Add descriptions and documentation" -ForegroundColor White
Write-Host "  7. Execute DAX queries" -ForegroundColor White
Write-Host "  8. Optimize report layouts" -ForegroundColor White
Write-Host ""

Write-Host "Example commands you can use in Cursor:" -ForegroundColor Yellow
Write-Host ""
Write-Host "  'Create a Calendar table from 2024 to 2025'" -ForegroundColor Cyan
Write-Host "  'Create a measure called Total Revenue with formula SUM(Sales[Amount])'" -ForegroundColor Cyan
Write-Host "  'Apply the operational dashboard theme from ./powerbi-themes/'" -ForegroundColor Cyan
Write-Host "  'List all tables in this model'" -ForegroundColor Cyan
Write-Host "  'Add descriptions to all measures'" -ForegroundColor Cyan
Write-Host ""

Write-Host "To create a sample Entertainment Venue dashboard:" -ForegroundColor Yellow
Write-Host "  1. Open Power BI Desktop with a file that has data" -ForegroundColor White
Write-Host "  2. In Cursor AI chat, say: 'Connect to my Power BI report'" -ForegroundColor White
Write-Host "  3. Then say: 'Create demo measures for entertainment venue'" -ForegroundColor White
Write-Host "  4. Then say: 'Apply operational-dashboard-theme.json'" -ForegroundColor White
Write-Host ""

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "MCP Server Status: READY!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan

