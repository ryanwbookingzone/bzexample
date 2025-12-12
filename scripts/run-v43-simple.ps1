# Simple v43 Launcher
Write-Host "🚀 Launching v43 - MCP Server + SDK Hybrid" -ForegroundColor Cyan
Write-Host ""

$htmlPath = Resolve-Path ".\tools\report-v43-mcp-server.html"

Write-Host "📄 Opening: $htmlPath" -ForegroundColor Yellow
Write-Host ""
Write-Host "💡 This approach combines:" -ForegroundColor Green
Write-Host "   • Power BI MCP Server for structure" -ForegroundColor White
Write-Host "   • REST API for report creation" -ForegroundColor White
Write-Host "   • SDK for visual authoring" -ForegroundColor White
Write-Host "   • AI for intelligent layouts" -ForegroundColor White
Write-Host ""
Write-Host "🔐 You will need to add token/datasetId/workspaceId to URL manually" -ForegroundColor Yellow
Write-Host "   OR authenticate through Power BI embed flow" -ForegroundColor Yellow
Write-Host ""

# Open in default browser
Start-Process $htmlPath

Write-Host "✅ Browser opened!" -ForegroundColor Green
Write-Host "📝 Check the browser for the 5-step process" -ForegroundColor Cyan

