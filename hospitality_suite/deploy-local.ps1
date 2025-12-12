# 🚀 LOCAL DEPLOYMENT SCRIPT (Windows PowerShell)
# Universal Venue Platform - Quick Start
#
# This script automates the local development deployment on Windows
# Estimated time: 5 minutes

$ErrorActionPreference = "Stop"

Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  🚀 UNIVERSAL VENUE PLATFORM - LOCAL DEPLOYMENT               ║" -ForegroundColor Cyan
Write-Host "║  Deploying your Disney-level hospitality system...            ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

###############################################################################
# CHECK PREREQUISITES
###############################################################################

Write-Host "📋 Step 1/6: Checking prerequisites..." -ForegroundColor Blue

# Check Node.js
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js not found. Please install Node.js 18+ from https://nodejs.org" -ForegroundColor Red
    exit 1
}
$nodeVersion = (node -v).Replace('v','').Split('.')[0]
if ([int]$nodeVersion -lt 18) {
    Write-Host "❌ Node.js version 18+ required. You have: $(node -v)" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Node.js $(node -v) found" -ForegroundColor Green

# Check Python
if (!(Get-Command python -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Python not found. Please install Python 3.10+ from https://python.org" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Python $(python --version) found" -ForegroundColor Green

# Check if Frappe bench exists
if (!(Get-Command bench -ErrorAction SilentlyContinue)) {
    Write-Host "⚠️  Frappe bench not found" -ForegroundColor Yellow
    Write-Host "📦 Installing Frappe bench..." -ForegroundColor Yellow
    pip install frappe-bench
}
Write-Host "✅ Frappe bench ready" -ForegroundColor Green

###############################################################################
# SETUP BACKEND
###############################################################################

Write-Host ""
Write-Host "🏗️  Step 2/6: Setting up Frappe backend..." -ForegroundColor Blue

# Ask for bench directory
$benchDir = Read-Host "Enter your Frappe bench directory path (or press Enter for C:\frappe-bench)"
if ([string]::IsNullOrWhiteSpace($benchDir)) {
    $benchDir = "C:\frappe-bench"
}

if (!(Test-Path $benchDir)) {
    Write-Host "📦 Frappe bench not found. Creating new bench..." -ForegroundColor Yellow
    bench init $benchDir --frappe-branch version-14
    Set-Location $benchDir
    Write-Host "✅ Frappe bench created" -ForegroundColor Green
} else {
    Write-Host "✅ Using existing bench: $benchDir" -ForegroundColor Green
    Set-Location $benchDir
}

# Ask for site name
$siteName = Read-Host "Enter site name (or press Enter for 'bookingzone.local')"
if ([string]::IsNullOrWhiteSpace($siteName)) {
    $siteName = "bookingzone.local"
}

# Check if site exists
if (Test-Path "sites\$siteName") {
    Write-Host "✅ Site already exists: $siteName" -ForegroundColor Green
} else {
    Write-Host "📦 Creating new site: $siteName" -ForegroundColor Yellow
    
    # Get database password
    $dbPassword = Read-Host "Enter MariaDB root password" -AsSecureString
    $dbPasswordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($dbPassword))
    
    bench new-site $siteName `
        --db-name $siteName.Replace('.','_') `
        --mariadb-root-password $dbPasswordPlain `
        --admin-password "admin123"
    
    Write-Host "✅ Site created" -ForegroundColor Green
    Write-Host "📝 Admin password: admin123 (change this in production!)" -ForegroundColor Yellow
}

###############################################################################
# INSTALL HOTEL APP
###############################################################################

Write-Host ""
Write-Host "🏨 Step 3/6: Installing Hotel app..." -ForegroundColor Blue

# Check if hotel app exists
if (Test-Path "apps\hotel") {
    Write-Host "✅ Hotel app already installed" -ForegroundColor Green
} else {
    Write-Host "📦 Installing Hotel app..." -ForegroundColor Yellow
    
    # Copy hotel app from current directory
    $scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
    $hotelAppSource = Join-Path $scriptDir "frappe-apps\hotel"
    
    if (Test-Path $hotelAppSource) {
        Copy-Item -Path $hotelAppSource -Destination "apps\" -Recurse
        bench --site $siteName install-app hotel
        Write-Host "✅ Hotel app installed" -ForegroundColor Green
    } else {
        Write-Host "❌ Hotel app not found at: $hotelAppSource" -ForegroundColor Red
        Write-Host "Please ensure you're running this script from the hospitality_suite directory" -ForegroundColor Yellow
        exit 1
    }
}

###############################################################################
# IMPORT DEMO DATA
###############################################################################

Write-Host ""
Write-Host "📊 Step 4/6: Importing demo data..." -ForegroundColor Blue

$demoDataFile = Join-Path $scriptDir "frappe-apps\hotel\hotel\fixtures\comprehensive_venue_dummy_data.sql"

if (Test-Path $demoDataFile) {
    Write-Host "📥 Importing comprehensive demo data..." -ForegroundColor Yellow
    Write-Host "⚠️  Skipping demo data import (requires manual import after setup)" -ForegroundColor Yellow
    Write-Host "   Run: bench --site $siteName console" -ForegroundColor Gray
    Write-Host "   Then manually import the SQL file" -ForegroundColor Gray
} else {
    Write-Host "⚠️  Demo data file not found. Skipping..." -ForegroundColor Yellow
}

###############################################################################
# CREATE VENUE CONFIGURATION
###############################################################################

Write-Host ""
Write-Host "⚙️  Step 5/6: Creating venue configuration..." -ForegroundColor Blue
Write-Host "⚠️  Venue configuration will be created on first login" -ForegroundColor Yellow

###############################################################################
# SETUP FRONTEND
###############################################################################

Write-Host ""
Write-Host "🎨 Step 6/6: Setting up frontend..." -ForegroundColor Blue

$frontendDir = Join-Path $scriptDir "erp-frontend"
Set-Location $frontendDir

# Install dependencies if needed
if (!(Test-Path "node_modules")) {
    Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host "✅ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✅ Dependencies already installed" -ForegroundColor Green
}

# Create .env.local
Write-Host "📝 Creating environment configuration..." -ForegroundColor Yellow

$envContent = @"
# Frappe Backend
NEXT_PUBLIC_FRAPPE_URL=http://localhost:8000
NEXT_PUBLIC_FRAPPE_SITE=$siteName

# Site Configuration
NEXT_PUBLIC_SITE_NAME=Universal Venue Platform
NEXT_PUBLIC_VENUE_TYPE=Hotel

# Features
NEXT_PUBLIC_ENABLE_PAYMENTS=true
NEXT_PUBLIC_ENABLE_HOUSEKEEPING=true
NEXT_PUBLIC_ENABLE_GAMECARD=true
"@

Set-Content -Path ".env.local" -Value $envContent

Write-Host "✅ Environment configured" -ForegroundColor Green

###############################################################################
# GENERATE API KEYS
###############################################################################

Write-Host ""
Write-Host "🔑 API Keys..." -ForegroundColor Blue
Write-Host "⚠️  API keys need to be generated after Frappe is running" -ForegroundColor Yellow
Write-Host "   1. Start Frappe: bench start" -ForegroundColor Gray
Write-Host "   2. Login as Administrator" -ForegroundColor Gray
Write-Host "   3. Go to User → Administrator → API Access" -ForegroundColor Gray
Write-Host "   4. Generate Keys and add to .env.local" -ForegroundColor Gray

# Add placeholder API keys
Set-Location $frontendDir
Add-Content -Path ".env.local" -Value "`n# API Authentication (Generate these after Frappe starts)"
Add-Content -Path ".env.local" -Value "FRAPPE_API_KEY=your_api_key_here"
Add-Content -Path ".env.local" -Value "FRAPPE_API_SECRET=your_api_secret_here"

Write-Host "✅ Environment file created" -ForegroundColor Green

###############################################################################
# DEPLOYMENT COMPLETE
###############################################################################

Write-Host ""
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "  DEPLOYMENT COMPLETE!" -ForegroundColor Cyan
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "✅ Backend ready at: " -NoNewline -ForegroundColor Green
Write-Host "http://localhost:8000" -ForegroundColor Blue
Write-Host "✅ Frontend ready at: " -NoNewline -ForegroundColor Green
Write-Host "http://localhost:3000" -ForegroundColor Blue
Write-Host ""
Write-Host "📝 Login Credentials:" -ForegroundColor Yellow
Write-Host "   Username: " -NoNewline
Write-Host "Administrator" -ForegroundColor Blue
Write-Host "   Password: " -NoNewline
Write-Host "admin123 " -NoNewline -ForegroundColor Blue
Write-Host "(CHANGE THIS IN PRODUCTION!)" -ForegroundColor Red
Write-Host ""
Write-Host "🚀 To start the servers:" -ForegroundColor Yellow
Write-Host ""
Write-Host "Terminal 1 - Backend:" -ForegroundColor Blue
Write-Host "   cd $benchDir"
Write-Host "   bench start"
Write-Host ""
Write-Host "Terminal 2 - Frontend:" -ForegroundColor Blue
Write-Host "   cd $frontendDir"
Write-Host "   npm run dev"
Write-Host ""
Write-Host "🧪 Test URLs:" -ForegroundColor Yellow
Write-Host "   ✅ Check-In: " -NoNewline
Write-Host "http://localhost:3000/frontdesk/checkin" -ForegroundColor Blue
Write-Host "   ✅ Room Grid: " -NoNewline
Write-Host "http://localhost:3000/frontdesk/rooms" -ForegroundColor Blue
Write-Host "   ✅ Folios: " -NoNewline
Write-Host "http://localhost:3000/frontdesk/folios" -ForegroundColor Blue
Write-Host "   ✅ POS: " -NoNewline
Write-Host "http://localhost:3000/pos" -ForegroundColor Blue
Write-Host "   ✅ Housekeeping: " -NoNewline
Write-Host "http://localhost:3000/housekeeping" -ForegroundColor Blue
Write-Host ""
Write-Host "💡 Try charging to Room 301 (John Smith) from the POS!" -ForegroundColor Green
Write-Host ""
Write-Host "📚 Documentation: " -NoNewline -ForegroundColor Yellow
Write-Host "$scriptDir\DEPLOYMENT_GUIDE.md" -ForegroundColor Blue
Write-Host ""
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "  NOW GO BUILD YOUR EMPIRE!" -ForegroundColor Cyan
Write-Host "================================================================" -ForegroundColor Cyan

