# ========================================
# BOOKINGZONE HOSPITALITY SUITE
# FULL AUTOMATED DEPLOYMENT SCRIPT
# ========================================

param(
    [switch]$SkipBuild = $false
)

$ErrorActionPreference = "Continue"  # Continue on errors to see what happens

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "BOOKINGZONE DEPLOYMENT STARTING" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

# ========================================
# STEP 1: VERIFY SYSTEM REQUIREMENTS
# ========================================
Write-Host "STEP 1: Checking system requirements..." -ForegroundColor Cyan

# Check Node.js
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVersion = node --version
    Write-Host "[OK] Node.js installed: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "[ERROR] Node.js not found! Please install from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check npm
if (Get-Command npm -ErrorAction SilentlyContinue) {
    $npmVersion = npm --version
    Write-Host "[OK] npm installed: $npmVersion" -ForegroundColor Green
} else {
    Write-Host "[ERROR] npm not found!" -ForegroundColor Red
    exit 1
}

Write-Host ""

# ========================================
# STEP 2: INSTALL DEPENDENCIES
# ========================================
Write-Host "STEP 2: Installing Node.js dependencies..." -ForegroundColor Cyan

if (!(Test-Path "node_modules")) {
    Write-Host "[INFO] Installing packages..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ERROR] npm install failed!" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "[OK] Dependencies already installed" -ForegroundColor Green
}

Write-Host ""

# ========================================
# STEP 3: ENVIRONMENT SETUP
# ========================================
Write-Host "STEP 3: Setting up environment..." -ForegroundColor Cyan

# Check if .env.local exists
if (!(Test-Path ".env.local")) {
    Write-Host "[WARN] .env.local not found. Creating from template..." -ForegroundColor Yellow
    Copy-Item "ENV_TEMPLATE.txt" ".env.local"
    Write-Host "[OK] Created .env.local" -ForegroundColor Green
    
    # Generate NEXTAUTH_SECRET
    $randomBytes = New-Object byte[] 32
    [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($randomBytes)
    $nextAuthSecret = [Convert]::ToBase64String($randomBytes)
    Add-Content ".env.local" "`nNEXTAUTH_SECRET=$nextAuthSecret"
    Write-Host "[OK] Generated NEXTAUTH_SECRET" -ForegroundColor Green
} else {
    Write-Host "[OK] .env.local exists" -ForegroundColor Green
}

Write-Host ""

# ========================================
# STEP 4: CREATE LOGS DIRECTORY
# ========================================
Write-Host "STEP 4: Creating logs directory..." -ForegroundColor Cyan

if (!(Test-Path "logs")) {
    New-Item -ItemType Directory -Path "logs" | Out-Null
    Write-Host "[OK] Created logs directory" -ForegroundColor Green
} else {
    Write-Host "[OK] Logs directory exists" -ForegroundColor Green
}

Write-Host ""

# ========================================
# STEP 5: BUILD APPLICATION
# ========================================
if (!$SkipBuild) {
    Write-Host "STEP 5: Building Next.js application..." -ForegroundColor Cyan

    Write-Host "[INFO] Running production build (this may take 2-5 minutes)..." -ForegroundColor Yellow
    npm run build
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Build completed successfully!" -ForegroundColor Green
    } else {
        Write-Host "[ERROR] Build failed! Check errors above." -ForegroundColor Red
        Write-Host "[INFO] You can skip build with: .\deploy.ps1 -SkipBuild" -ForegroundColor Yellow
        exit 1
    }
} else {
    Write-Host "STEP 5: Skipping build (using existing build)..." -ForegroundColor Yellow
}

Write-Host ""

# ========================================
# STEP 6: START SERVICES
# ========================================
Write-Host "STEP 6: Starting services..." -ForegroundColor Cyan

# Kill any existing processes on port 3000
$port = 3000
try {
    $connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    if ($connections) {
        Write-Host "[WARN] Port $port is in use. Killing existing processes..." -ForegroundColor Yellow
        foreach ($conn in $connections) {
            try {
                Stop-Process -Id $conn.OwningProcess -Force -ErrorAction SilentlyContinue
            } catch {
                # Ignore errors
            }
        }
        Start-Sleep -Seconds 2
        Write-Host "[OK] Cleared port $port" -ForegroundColor Green
    }
} catch {
    # Port not in use, which is fine
}

# Start Next.js in production mode
Write-Host "[INFO] Starting Next.js server on http://localhost:$port..." -ForegroundColor Yellow

# Start server as a background job
$job = Start-Job -ScriptBlock {
    param($workingDir)
    Set-Location $workingDir
    npm start 2>&1
} -ArgumentList (Get-Location).Path

# Save job ID
$jobId = $job.Id
Write-Host "[INFO] Server started as Job ID: $jobId" -ForegroundColor Yellow

# Wait for server to start
Write-Host "[INFO] Waiting for server to start (max 60 seconds)..." -ForegroundColor Yellow
$started = $false
for ($i = 0; $i -lt 60; $i++) {
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:$port" -Method Head -TimeoutSec 2 -ErrorAction SilentlyContinue
        if ($response) {
            $started = $true
            break
        }
    } catch {
        # Still waiting
    }
    Start-Sleep -Seconds 1
    if ($i % 5 -eq 0) {
        Write-Host "." -NoNewline
    }
}
Write-Host ""

if ($started) {
    Write-Host "[OK] Server started successfully!" -ForegroundColor Green
} else {
    Write-Host "[ERROR] Server failed to start within 60 seconds" -ForegroundColor Red
    Write-Host "[INFO] Checking job state..." -ForegroundColor Yellow
    $jobState = Get-Job -Id $jobId
    Write-Host "Job State: $($jobState.State)" -ForegroundColor Yellow
    
    if ($jobState.State -eq "Failed") {
        Write-Host "[ERROR] Job failed. Receiving output..." -ForegroundColor Red
        Receive-Job -Id $jobId
    }
    
    Write-Host "[INFO] You can check the job manually with: Get-Job -Id $jobId | Receive-Job" -ForegroundColor Yellow
}

Write-Host ""

# ========================================
# STEP 7: VERIFY DEPLOYMENT
# ========================================
if ($started) {
    Write-Host "STEP 7: Verifying deployment..." -ForegroundColor Cyan

    $endpoints = @("/", "/bookings", "/products/addons")

    foreach ($endpoint in $endpoints) {
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:$port$endpoint" -Method Head -TimeoutSec 5 -ErrorAction SilentlyContinue
            $statusCode = $response.StatusCode
            if ($statusCode -eq 200 -or $statusCode -eq 302) {
                Write-Host "[OK] Endpoint ${endpoint}: $statusCode" -ForegroundColor Green
            } else {
                Write-Host "[WARN] Endpoint ${endpoint}: $statusCode" -ForegroundColor Yellow
            }
        } catch {
            Write-Host "[WARN] Endpoint ${endpoint}: Could not connect" -ForegroundColor Yellow
        }
    }
}

Write-Host ""

# ========================================
# DEPLOYMENT COMPLETE
# ========================================
Write-Host "=========================================" -ForegroundColor Green
Write-Host "DEPLOYMENT COMPLETE!" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green
Write-Host ""
Write-Host "APPLICATION URL: http://localhost:$port" -ForegroundColor Cyan
Write-Host "ADMIN PANEL: http://localhost:$port/bookings" -ForegroundColor Cyan
Write-Host "PRODUCTS: http://localhost:$port/products/addons" -ForegroundColor Cyan
Write-Host ""
Write-Host "Server Job ID: $jobId" -ForegroundColor White
Write-Host ""
Write-Host "=========================================" -ForegroundColor Yellow
Write-Host "NEXT STEPS:" -ForegroundColor Yellow
Write-Host "=========================================" -ForegroundColor Yellow
Write-Host "1. Open http://localhost:$port in your browser"
Write-Host "2. Review .env.local and update API keys if needed"
Write-Host "3. Set up database (run database\guest-folio-schema.sql in MySQL)"
Write-Host ""
Write-Host "MANAGEMENT COMMANDS:" -ForegroundColor Cyan
Write-Host "  Stop server: Stop-Job -Id $jobId; Remove-Job -Id $jobId"
Write-Host "  View logs: Get-Job -Id $jobId | Receive-Job"
Write-Host "  Check status: Get-Job -Id $jobId"
Write-Host "  Restart: npm start"
Write-Host ""
Write-Host "=========================================" -ForegroundColor Green

# Open browser automatically
Start-Sleep -Seconds 2
Start-Process "http://localhost:$port"

Write-Host ""
Write-Host "[INFO] Browser opened. Server is running in background." -ForegroundColor Yellow
Write-Host "[INFO] This PowerShell window can be closed. Server will continue running." -ForegroundColor Yellow
Write-Host ""
