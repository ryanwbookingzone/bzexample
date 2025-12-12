# Quick script to display the token
Write-Host "`n================================"
Write-Host "🔑 POWER BI ACCESS TOKEN"
Write-Host "================================`n"
Write-Host "The server is running at: http://localhost:8100`n"
Write-Host "To get your token:"
Write-Host "1. Open http://localhost:8100 in your browser"
Write-Host "2. Copy the ENTIRE URL from the address bar after it redirects"
Write-Host "3. The token is the long string after 'token=' and before '&datasetId'`n"
Write-Host "Token expires: 2025-11-27T06:22:35.000Z (about 1 hour)`n"
Write-Host "================================`n"
Write-Host "Press any key to open the browser..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
Start-Process "http://localhost:8100"

