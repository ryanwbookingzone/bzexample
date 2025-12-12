# AI-Voice Operator System - Quick Start Script
# This script sets up and launches the complete voice-first operator system

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "   🎙️  AI-VOICE OPERATOR SYSTEM" -ForegroundColor Cyan
Write-Host "   Voice-First Interface for Operators" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "✓ Checking Node.js installation..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "  Please install Node.js from: https://nodejs.org" -ForegroundColor Red
    exit 1
}
Write-Host "  ✓ Node.js $nodeVersion detected" -ForegroundColor Green

# Navigate to backend directory
Write-Host ""
Write-Host "✓ Setting up backend..." -ForegroundColor Yellow
cd backend

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "  → Installing dependencies (this may take a minute)..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ✗ Failed to install dependencies!" -ForegroundColor Red
        exit 1
    }
    Write-Host "  ✓ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "  ✓ Dependencies already installed" -ForegroundColor Green
}

# Create .env file if it doesn't exist
if (-not (Test-Path ".env")) {
    Write-Host ""
    Write-Host "✓ Creating .env configuration file..." -ForegroundColor Yellow
    
    $envContent = @"
# Server Configuration
PORT=5000
NODE_ENV=development
API_VERSION=v1

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# AI API Keys
GROK_API_KEY=xai-btjbTc96K5uS62cK9jWvYXHUQlgSznKsonAsvOiB69gxqQdx8Au51kI1eNhBQp3jOv9iQDT2UH2SQDWg
GEMINI_API_KEY=AIzaSyBKfZPkpCW9KPi0t4HEDS6XJhz05HEd250

# Database Configuration (optional)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hospitality_suite
DB_USER=postgres
DB_PASSWORD=password

# JWT Secret (for authentication)
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d

# Session Configuration
SESSION_SECRET=your-session-secret-here
"@
    
    Set-Content -Path ".env" -Value $envContent
    Write-Host "  ✓ .env file created with API keys" -ForegroundColor Green
} else {
    Write-Host "  ✓ .env file already exists" -ForegroundColor Green
}

# Start the backend server
Write-Host ""
Write-Host "✓ Starting backend server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "   🚀 BACKEND SERVER STARTING..." -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Start backend in new window
$backendProcess = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm run dev" -PassThru

Start-Sleep -Seconds 3

# Start frontend server
Write-Host ""
Write-Host "✓ Starting frontend server..." -ForegroundColor Yellow
cd ../demo

$frontendProcess = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npx http-server -p 3000 -c-1 --cors" -PassThru

Start-Sleep -Seconds 2

# Open browser
Write-Host ""
Write-Host "✓ Opening browser..." -ForegroundColor Yellow
Start-Sleep -Seconds 2
Start-Process "http://localhost:3000/operator-ai-voice.html"

# Display success message
Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "   ✨ SYSTEM READY! ✨" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend API:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend UI:  http://localhost:3000/operator-ai-voice.html" -ForegroundColor Cyan
Write-Host ""
Write-Host "🎤 Voice Interface:" -ForegroundColor Yellow
Write-Host "   - Tap the microphone and speak naturally" -ForegroundColor White
Write-Host "   - Try: 'Show me today's performance'" -ForegroundColor White
Write-Host "   - Or use Quick Action buttons" -ForegroundColor White
Write-Host ""
Write-Host "📊 Demo Portal:" -ForegroundColor Yellow
Write-Host "   http://localhost:3000/launch_demo.html" -ForegroundColor White
Write-Host ""
Write-Host "📖 Documentation:" -ForegroundColor Yellow
Write-Host "   See AI_VOICE_OPERATOR_README.md for full guide" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop all services" -ForegroundColor Gray
Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""

# Keep script running
Write-Host "System is running. Press Ctrl+C to stop..." -ForegroundColor Yellow
try {
    while ($true) {
        Start-Sleep -Seconds 1
    }
} finally {
    # Cleanup
    Write-Host ""
    Write-Host "Stopping services..." -ForegroundColor Yellow
    Stop-Process -Id $backendProcess.Id -ErrorAction SilentlyContinue
    Stop-Process -Id $frontendProcess.Id -ErrorAction SilentlyContinue
    Write-Host "Services stopped. Goodbye!" -ForegroundColor Green
}

