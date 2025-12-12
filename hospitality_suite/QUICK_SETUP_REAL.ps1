# Quick Setup Script for REAL Frappe Application (PowerShell)

Write-Host "🚀 Setting up REAL Hospitality Suite Application..." -ForegroundColor Green

# Check prerequisites
Write-Host "📋 Checking prerequisites..." -ForegroundColor Cyan
try {
    $pythonVersion = python --version 2>&1
    Write-Host "✅ Python: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Python 3 not found. Please install Python 3.10+" -ForegroundColor Red
    exit 1
}

try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js 16+" -ForegroundColor Red
    exit 1
}

# Install bench if not installed
try {
    $benchVersion = bench --version 2>&1
    Write-Host "✅ Bench: $benchVersion" -ForegroundColor Green
} catch {
    Write-Host "📦 Installing Frappe Bench..." -ForegroundColor Yellow
    pip3 install frappe-bench
}

# Navigate to parent directory
$parentDir = Split-Path -Parent $PSScriptRoot
Set-Location $parentDir

# Create bench directory
if (-not (Test-Path "frappe-bench")) {
    Write-Host "🏗️ Creating Frappe Bench..." -ForegroundColor Yellow
    bench init frappe-bench --python python3
}

Set-Location frappe-bench

# Get ERPNext if not exists
if (-not (Test-Path "apps/erpnext")) {
    Write-Host "📦 Getting ERPNext..." -ForegroundColor Yellow
    bench get-app erpnext --branch version-15
}

# Create site if not exists
if (-not (Test-Path "sites/hospitality-one.local")) {
    Write-Host "🌐 Creating site..." -ForegroundColor Yellow
    Write-Host "⚠️ You will be prompted for admin password and MariaDB root password" -ForegroundColor Yellow
    bench new-site hospitality-one.local
}

# Install ERPNext if not installed
Write-Host "⚙️ Installing ERPNext..." -ForegroundColor Yellow
bench --site hospitality-one.local install-app erpnext

# Copy hospitality_suite app
if (-not (Test-Path "apps/hospitality_suite")) {
    Write-Host "📦 Installing Hospitality Suite..." -ForegroundColor Yellow
    Copy-Item -Path "..\hospitality_suite" -Destination "apps\hospitality_suite" -Recurse -Force
}

# Install Hospitality Suite app
Write-Host "⚙️ Installing Hospitality Suite..." -ForegroundColor Yellow
bench --site hospitality-one.local install-app hospitality_suite

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Start the server with:" -ForegroundColor Cyan
Write-Host "   cd frappe-bench" -ForegroundColor White
Write-Host "   bench start" -ForegroundColor White
Write-Host ""
Write-Host "📍 Access at:" -ForegroundColor Cyan
Write-Host "   http://localhost:8000" -ForegroundColor White
Write-Host "   Login: Administrator / [your password]" -ForegroundColor White
Write-Host ""
Write-Host "📊 To generate sample data:" -ForegroundColor Cyan
Write-Host "   bench --site hospitality-one.local console" -ForegroundColor White
Write-Host "   Then run: from hospitality_suite.utils.sample_data_generator import generate_all_sample_data; generate_all_sample_data()" -ForegroundColor White

