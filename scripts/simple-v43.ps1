# Simplest v43 Launcher
Write-Host "v43 - Enter Power BI credentials" -ForegroundColor Cyan
Write-Host ""

$token = Read-Host "Power BI Token (or press Enter to skip)"
$datasetId = Read-Host "Dataset ID (or press Enter to use default)"
$workspaceId = Read-Host "Workspace ID (or press Enter to use default)"

if (-not $datasetId) {
    $datasetId = "a2bc7733-838a-42a5-982d-817a994b3038"
}

if (-not $workspaceId) {
    $workspaceId = "834b78ae-a250-4039-bf93-00129cee9782"
}

if ($token) {
    $tokenEncoded = [uri]::EscapeDataString($token)
    $url = "http://localhost:3556/tools/report-v43-mcp-server.html?token=$tokenEncoded&datasetId=$datasetId&workspaceId=$workspaceId&tokenType=0"
} else {
    Write-Host "No token provided - opening without auth (you can login interactively)" -ForegroundColor Yellow
    $url = "http://localhost:3556/tools/report-v43-mcp-server.html"
}

Write-Host ""
Write-Host "Opening: $url" -ForegroundColor Green
Start-Process "chrome" $url





