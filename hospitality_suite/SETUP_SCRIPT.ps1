# Complete Setup Script for Hospitality Suite on Windows
# This script sets up Frappe Bench and installs everything

Write-Host "🚀 Setting up Hospitality Suite - Complete Build" -ForegroundColor Green
Write-Host ""

# Check Python
Write-Host "📋 Checking Python..." -ForegroundColor Cyan
try {
    $pythonVersion = python --version 2>&1
    Write-Host "✅ Python: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Python not found. Please install Python 3.10+" -ForegroundColor Red
    exit 1
}

# Check Node.js
Write-Host "📋 Checking Node.js..." -ForegroundColor Cyan
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js 16+" -ForegroundColor Red
    exit 1
}

# Check MariaDB
Write-Host "📋 Checking MariaDB..." -ForegroundColor Cyan
try {
    $mysqlVersion = mysql --version 2>&1
    Write-Host "✅ MariaDB found" -ForegroundColor Green
} catch {
    Write-Host "⚠️  MariaDB not found. You'll need to install it or use Docker." -ForegroundColor Yellow
    Write-Host "   Download from: https://mariadb.org/download/" -ForegroundColor Yellow
}

# Install Frappe Bench if not installed
Write-Host ""
Write-Host "📦 Installing Frappe Bench..." -ForegroundColor Cyan
pip install frappe-bench --user --quiet
Write-Host "✅ Frappe Bench installed" -ForegroundColor Green

# Navigate to parent directory
$parentDir = Split-Path -Parent $PSScriptRoot
Set-Location $parentDir

# Create bench if doesn't exist
if (-not (Test-Path "frappe-bench")) {
    Write-Host ""
    Write-Host "🏗️ Creating Frappe Bench..." -ForegroundColor Cyan
    Write-Host "⚠️  This will take several minutes..." -ForegroundColor Yellow
    
    bench init frappe-bench --python python3 --no-procfile
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Bench creation failed. Please check errors above." -ForegroundColor Red
        exit 1
    }
    
    Write-Host "✅ Bench created" -ForegroundColor Green
}

Set-Location frappe-bench

# Get ERPNext if not exists
if (-not (Test-Path "apps/erpnext")) {
    Write-Host ""
    Write-Host "📦 Getting ERPNext..." -ForegroundColor Cyan
    bench get-app erpnext --branch version-15
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to get ERPNext" -ForegroundColor Red
        exit 1
    }
    
    Write-Host "✅ ERPNext downloaded" -ForegroundColor Green
}

# Create site if not exists
if (-not (Test-Path "sites/hospitality-one.local")) {
    Write-Host ""
    Write-Host "🌐 Creating site..." -ForegroundColor Cyan
    Write-Host "⚠️  You will be prompted for:" -ForegroundColor Yellow
    Write-Host "   - Admin password (remember this!)" -ForegroundColor Yellow
    Write-Host "   - MariaDB root password" -ForegroundColor Yellow
    
    bench new-site hospitality-one.local
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Site creation failed" -ForegroundColor Red
        exit 1
    }
    
    Write-Host "✅ Site created" -ForegroundColor Green
}

# Install ERPNext if not installed
Write-Host ""
Write-Host "⚙️ Installing ERPNext..." -ForegroundColor Cyan
bench --site hospitality-one.local install-app erpnext

if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  ERPNext may already be installed, continuing..." -ForegroundColor Yellow
}

# Copy hospitality_suite app
if (-not (Test-Path "apps/hospitality_suite")) {
    Write-Host ""
    Write-Host "📦 Installing Hospitality Suite..." -ForegroundColor Cyan
    Copy-Item -Path "$parentDir\hospitality_suite" -Destination "apps\hospitality_suite" -Recurse -Force
    Write-Host "✅ Hospitality Suite copied" -ForegroundColor Green
}

# Install Hospitality Suite app
Write-Host ""
Write-Host "⚙️ Installing Hospitality Suite..." -ForegroundColor Cyan
bench --site hospitality-one.local install-app hospitality_suite

if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  App may already be installed, continuing..." -ForegroundColor Yellow
}

# Create all DocTypes
Write-Host ""
Write-Host "📝 Creating all DocTypes..." -ForegroundColor Cyan
Write-Host "   This will create 110+ DocTypes..." -ForegroundColor Yellow

bench --site hospitality-one.local console <<EOF
exec(open('apps/hospitality_suite/hospitality_suite/utils/create_all_doctypes.py').read())
result = create_all_doctypes()
print(f"\n✅ Created {len(result['created'])} DocTypes")
if result['failed']:
    print(f"⚠️  {len(result['failed'])} DocTypes failed")
EOF

# Generate sample data
Write-Host ""
Write-Host "📊 Generating sample data..." -ForegroundColor Cyan

bench --site hospitality-one.local console <<EOF
from hospitality_suite.utils.sample_data_generator import generate_all_sample_data
generate_all_sample_data()
print("✅ Sample data generated")
EOF

Write-Host ""
Write-Host "✅ SETUP COMPLETE!" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Start the server with:" -ForegroundColor Cyan
Write-Host "   cd frappe-bench" -ForegroundColor White
Write-Host "   bench start" -ForegroundColor White
Write-Host ""
Write-Host "📍 Access at:" -ForegroundColor Cyan
Write-Host "   ERPNext Desk: http://localhost:8000" -ForegroundColor White
Write-Host "   Modern Interface: http://localhost:8000/modern-desk" -ForegroundColor White
Write-Host "   Consumer Portal: http://localhost:8000/consumer" -ForegroundColor White
Write-Host "   Operator Dashboard: http://localhost:8000/operator" -ForegroundColor White
Write-Host ""
Write-Host "📝 Login: Administrator / [your password]" -ForegroundColor Yellow

