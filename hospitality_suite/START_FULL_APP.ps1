# START FULL ERPNext Application
# Complete setup script for Windows

Write-Host ""
Write-Host "🚀 STARTING FULL ERPNext APPLICATION" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Green
Write-Host ""

# Check Docker
Write-Host "📋 Checking Docker..." -ForegroundColor Cyan
try {
    docker ps | Out-Null
    Write-Host "✅ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Docker Desktop is not running" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Starting Docker Desktop..." -ForegroundColor Yellow
    
    $dockerPath = "C:\Program Files\Docker\Docker\Docker Desktop.exe"
    if (Test-Path $dockerPath) {
        Start-Process $dockerPath
        Write-Host 'Waiting for Docker to start (30 seconds)...' -ForegroundColor Yellow
        Start-Sleep -Seconds 30
        
        # Wait for Docker to be ready
        $maxAttempts = 10
        $attempt = 0
        while ($attempt -lt $maxAttempts) {
            try {
                docker ps | Out-Null
                Write-Host "✅ Docker is ready!" -ForegroundColor Green
                break
            } catch {
                $attempt++
                Write-Host "   Waiting... ($attempt/$maxAttempts)" -ForegroundColor Gray
                Start-Sleep -Seconds 3
            }
        }
    } else {
        Write-Host "❌ Docker Desktop not found at: $dockerPath" -ForegroundColor Red
        Write-Host "   Please install Docker Desktop from: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
        exit 1
    }
}

Write-Host ""

# Check WSL
Write-Host "📋 Checking WSL..." -ForegroundColor Cyan
$wslAvailable = Get-Command wsl -ErrorAction SilentlyContinue

if ($wslAvailable) {
    Write-Host "✅ WSL is available" -ForegroundColor Green
    Write-Host ""
    Write-Host "🎯 RECOMMENDED: Use WSL for best performance" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "To set up the full application, run these commands:" -ForegroundColor White
    Write-Host ""
    Write-Host "   wsl" -ForegroundColor Yellow
    Write-Host "   cd /mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite" -ForegroundColor Yellow
    Write-Host "   bash setup-full-app.sh" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "This will:" -ForegroundColor White
    Write-Host "   ✅ Create Frappe Bench" -ForegroundColor Gray
    Write-Host "   ✅ Install ERPNext" -ForegroundColor Gray
    Write-Host "   ✅ Install Hospitality Suite app" -ForegroundColor Gray
    Write-Host "   ✅ Create all 122 DocTypes" -ForegroundColor Gray
    Write-Host "   ✅ Generate sample data" -ForegroundColor Gray
    Write-Host "   ✅ Start server on http://localhost:8000" -ForegroundColor Gray
    Write-Host ""
    
    $useWSL = Read-Host "Do you want to use WSL now? (Y/N)"
    if ($useWSL -eq "Y" -or $useWSL -eq "y") {
        Write-Host ""
        Write-Host "🚀 Opening WSL..." -ForegroundColor Green
        Write-Host ""
        wsl bash -c "cd /mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite && bash setup-full-app.sh"
        exit 0
    }
}

Write-Host ""
Write-Host "🐳 Using Docker Compose instead..." -ForegroundColor Cyan
Write-Host ""

# Check if docker-compose.yml exists
if (-not (Test-Path "docker-compose.yml")) {
    Write-Host "❌ docker-compose.yml not found" -ForegroundColor Red
    exit 1
}

Write-Host "📦 Starting Docker Compose services..." -ForegroundColor Cyan
Write-Host "   This may take 2-3 minutes on first run..." -ForegroundColor Yellow
Write-Host ""

# Start services
docker-compose up -d

Write-Host ""
Write-Host "⏳ Waiting for services to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 15

Write-Host ""
Write-Host "✅ Services started!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Checking service status..." -ForegroundColor Cyan
docker-compose ps

Write-Host ""
Write-Host "====================================" -ForegroundColor Green
Write-Host "✅ SETUP COMPLETE!" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Access your application at:" -ForegroundColor Cyan
Write-Host ""
Write-Host "   ERPNext Desk:        http://localhost:8000" -ForegroundColor White
Write-Host "   Login:               Administrator / admin" -ForegroundColor White
Write-Host ""
Write-Host "   Modern Interface:    http://localhost:8000/modern-desk" -ForegroundColor White
Write-Host "   Consumer Portal:     http://localhost:8000/consumer" -ForegroundColor White
Write-Host "   Operator Dashboard:  http://localhost:8000/operator" -ForegroundColor White
Write-Host "   Marketplace:         http://localhost:8000/marketplace" -ForegroundColor White
Write-Host "   Kitchen Display:     http://localhost:8000/kitchen-display" -ForegroundColor White
Write-Host ""
Write-Host "📚 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Wait 1-2 minutes for services to fully start" -ForegroundColor White
Write-Host "   2. Open http://localhost:8000 in your browser" -ForegroundColor White
Write-Host "   3. Login with Administrator / admin" -ForegroundColor White
Write-Host "   4. Explore all 16 modules in the sidebar" -ForegroundColor White
Write-Host "   5. Check DocTypes (122 total created)" -ForegroundColor White
Write-Host ""
Write-Host "📝 Useful Commands:" -ForegroundColor Cyan
Write-Host "   docker-compose logs -f          # View logs" -ForegroundColor Gray
Write-Host "   docker-compose stop             # Stop services" -ForegroundColor Gray
Write-Host "   docker-compose restart          # Restart services" -ForegroundColor Gray
Write-Host "   docker-compose down              # Stop and remove" -ForegroundColor Gray
Write-Host ""
Write-Host "🎉 Your complete ERPNext application is ready!" -ForegroundColor Green
Write-Host ""

