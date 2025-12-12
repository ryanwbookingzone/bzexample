# Paste credentials and launch v43
Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "   v43 - PASTE YOUR POWER BI CREDENTIALS" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "From the Power BI Embed Playground, paste:" -ForegroundColor Yellow
Write-Host ""

Write-Host "[1/3] Access Token (paste the ENTIRE token):" -ForegroundColor White
$token = Read-Host

Write-Host ""
Write-Host "[2/3] Dataset ID (or press Enter for default):" -ForegroundColor White
$datasetId = Read-Host
if (-not $datasetId) {
    $datasetId = "a2bc7733-838a-42a5-982d-817a994b3038"
    Write-Host "    Using default: $datasetId" -ForegroundColor Gray
}

Write-Host ""
Write-Host "[3/3] Workspace ID (or press Enter for default):" -ForegroundColor White
$workspaceId = Read-Host
if (-not $workspaceId) {
    $workspaceId = "834b78ae-a250-4039-bf93-00129cee9782"
    Write-Host "    Using default: $workspaceId" -ForegroundColor Gray
}

Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "   LAUNCHING V43 WITH YOUR CREDENTIALS..." -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""

$tokenEncoded = [uri]::EscapeDataString($token)
$url = "http://localhost:3556/tools/report-v43-mcp-server.html?token=$tokenEncoded&datasetId=$datasetId&workspaceId=$workspaceId&tokenType=0"

Write-Host "Opening Chrome with authenticated URL..." -ForegroundColor Cyan
Start-Process "chrome" $url

Write-Host ""
Write-Host "✅ DONE! Browser opened with authentication!" -ForegroundColor Green
Write-Host ""
Write-Host "🎯 In the browser, click 'Create Report (MCP + SDK)' to start!" -ForegroundColor Yellow
Write-Host ""





