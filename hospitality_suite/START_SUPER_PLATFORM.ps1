Write-Host "🚀 Starting Super Speech Platform (Fixed & Persistent)..." -ForegroundColor Green

# 1. Check Docker
$dockerRunning = Get-Process docker -ErrorAction SilentlyContinue
if (-not $dockerRunning) {
    Write-Host "⚠️  Docker Desktop is NOT running!" -ForegroundColor Red
    exit
}

# 2. Start LiveKit (Fixed Ports)
Write-Host "Starting LiveKit Server..."
docker rm -f livekit 2>$null
docker run -d --name livekit -p 7880:7880 -p 60000-60100:60000-60100/udp livekit/livekit-server
if ($?) { Write-Host "✅ LiveKit started (Ports 60000-60100)" -ForegroundColor Green }

# 3. Start Qdrant (Persistent)
Write-Host "Starting Qdrant Vector DB..."
docker rm -f qdrant 2>$null
# Use absolute path for Windows volume mounting
$currentPath = Get-Location
docker run -d --name qdrant -p 6333:6333 -v "$currentPath/qdrant_data:/qdrant/storage" qdrant/qdrant
if ($?) { Write-Host "✅ Qdrant started (Saved to ./qdrant_data)" -ForegroundColor Green }

# 4. Start Python Agent
Write-Host "Launching Universal Agent..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd hospitality_suite; python universal_agent_opensource.py"

# 5. Start Frontend
Write-Host "Launching Frontend..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd hospitality_suite/erp-frontend; npx next dev -p 3006"

Write-Host "🎉 System Online! Go to http://localhost:3006/agent" -ForegroundColor Cyan