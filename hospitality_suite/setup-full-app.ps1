# Full ERPNext Setup Script for Windows
# This sets up the complete Hospitality Suite application with all features

Write-Host "🚀 Setting up FULL ERPNext Application with Hospitality Suite..." -ForegroundColor Green
Write-Host ""

# Check if Docker is running
try {
    docker info | Out-Null
    Write-Host "✅ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not running. Please start Docker Desktop first." -ForegroundColor Red
    exit 1
}

Write-Host ""

# Check if WSL is available (better option for Windows)
$wslAvailable = Get-Command wsl -ErrorAction SilentlyContinue

if ($wslAvailable) {
    Write-Host "✅ WSL detected - Using WSL for better performance" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 To set up the full application, run these commands in WSL:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "   wsl" -ForegroundColor White
    Write-Host "   cd /mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite" -ForegroundColor White
    Write-Host "   bash setup-full-app.sh" -ForegroundColor White
    Write-Host ""
    Write-Host "Or use Docker Compose:" -ForegroundColor Cyan
    Write-Host "   docker-compose up -d" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host "⚠️  WSL not detected. Using Docker Compose..." -ForegroundColor Yellow
    Write-Host ""
    
    # Use Docker Compose
    Write-Host "📦 Starting Docker Compose setup..." -ForegroundColor Cyan
    
    docker-compose up -d
    
    Write-Host ""
    Write-Host "⏳ Waiting for services to start..." -ForegroundColor Yellow
    Start-Sleep -Seconds 10
    
    Write-Host ""
    Write-Host "✅ Services started!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📍 Access at:" -ForegroundColor Cyan
    Write-Host "   ERPNext Desk: http://localhost:8000" -ForegroundColor White
    Write-Host "   Login: Administrator / admin" -ForegroundColor White
    Write-Host ""
}

Write-Host ""
Write-Host "📚 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Wait for services to fully start (may take 2-3 minutes)" -ForegroundColor White
Write-Host "2. Access http://localhost:8000" -ForegroundColor White
Write-Host "3. Login with Administrator / admin" -ForegroundColor White
Write-Host "4. All modules and DocTypes will be available" -ForegroundColor White
Write-Host ""

