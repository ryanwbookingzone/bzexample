# Test v43 - MCP Server + SDK Hybrid
Write-Host "🧪 Testing v43 (MCP Server + SDK Hybrid)" -ForegroundColor Cyan
Write-Host ""

# Note: The HTML file handles authentication via interactive browser login
# Token parameters will be obtained through the embedded Power BI authentication flow

$port = 3556
$htmlFile = "report-v43-mcp-server.html"

Write-Host "🚀 Starting local web server on port $port..." -ForegroundColor Yellow
Write-Host ""

# Start simple HTTP server in background
$serverJob = Start-Job -ScriptBlock {
    param($port)
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://localhost:$port/")
    $listener.Start()
    Write-Host "✅ Server listening on http://localhost:$port"
    
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        # Get the requested file path
        $urlPath = $request.Url.LocalPath
        if ($urlPath -eq "/") {
            $urlPath = "/tools/$using:htmlFile"
        }
        
        # Map to filesystem path
        $filePath = Join-Path $PWD ($urlPath.TrimStart('/').Replace('/', '\'))
        
        if (Test-Path $filePath) {
            $content = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentLength64 = $content.Length
            
            # Set content type
            $ext = [System.IO.Path]::GetExtension($filePath)
            switch ($ext) {
                ".html" { $response.ContentType = "text/html" }
                ".js" { $response.ContentType = "application/javascript" }
                ".css" { $response.ContentType = "text/css" }
                default { $response.ContentType = "application/octet-stream" }
            }
            
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            $response.StatusCode = 404
            $msg = [System.Text.Encoding]::UTF8.GetBytes("404 - File Not Found")
            $response.OutputStream.Write($msg, 0, $msg.Length)
        }
        
        $response.Close()
    }
    $listener.Stop()
} -ArgumentList $port

# Wait a moment for server to start
Start-Sleep -Seconds 2

# Build URL
$url = "http://localhost:$port/tools/$htmlFile"

Write-Host "🌐 Opening browser..." -ForegroundColor Green
Write-Host ""
Write-Host "📋 URL: $url" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 This version demonstrates:" -ForegroundColor Yellow
Write-Host "   1️⃣  Power BI MCP Server integration (simulated)" -ForegroundColor White
Write-Host "   2️⃣  REST API report creation" -ForegroundColor White
Write-Host "   3️⃣  TMDL/TMSL structure definition" -ForegroundColor White
Write-Host "   4️⃣  SDK embedding and authoring" -ForegroundColor White
Write-Host "   5️⃣  AI-powered visual generation" -ForegroundColor White
Write-Host ""
Write-Host "🔐 Authentication:" -ForegroundColor Yellow
Write-Host "   You'll be prompted to sign in to Power BI when the browser opens" -ForegroundColor White
Write-Host "   Use your Microsoft account with Power BI access" -ForegroundColor White
Write-Host ""
Write-Host "✅ Browser opening in 3 seconds..." -ForegroundColor Green
Start-Sleep -Seconds 3

# Open browser
Start-Process $url

Write-Host ""
Write-Host "✅ v43 Test Running!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Watch the browser console for detailed logs" -ForegroundColor Cyan
Write-Host "🎯 The 5-step process will execute automatically" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Keep script running
try {
    Wait-Job -Job $serverJob
} finally {
    Remove-Job -Job $serverJob -Force
}





