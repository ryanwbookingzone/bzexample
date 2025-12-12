# Automated Crawler Setup Script
# Run this to set up everything automatically

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "🚀 ENHANCED CRAWLER SETUP" -ForegroundColor Cyan
Write-Host "============================================================`n" -ForegroundColor Cyan

# Step 1: Check Python
Write-Host "📍 Step 1: Checking Python..." -ForegroundColor Yellow
try {
    $pythonVersion = python --version 2>&1
    Write-Host "   ✅ Found: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Python not found! Install Python 3.8+ first." -ForegroundColor Red
    exit 1
}

# Step 2: Install Dependencies
Write-Host "`n📍 Step 2: Installing dependencies..." -ForegroundColor Yellow
Write-Host "   Running: pip install -r requirements-crawler.txt`n" -ForegroundColor Gray

pip install -r requirements-crawler.txt

if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✅ Dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Some packages may have failed. Check errors above." -ForegroundColor Yellow
}

# Step 3: Create .env file
Write-Host "`n📍 Step 3: Configuring environment..." -ForegroundColor Yellow

if (Test-Path ".env") {
    Write-Host "   ℹ️  .env file already exists" -ForegroundColor Cyan
    $overwrite = Read-Host "   Overwrite? (y/n)"
    if ($overwrite -ne "y") {
        Write-Host "   Keeping existing .env file" -ForegroundColor Yellow
    } else {
        Copy-Item ".env.example" ".env" -Force
        Write-Host "   ✅ Created new .env file from .env.example" -ForegroundColor Green
    }
} else {
    Copy-Item ".env.example" ".env" -Force
    Write-Host "   ✅ Created .env file from .env.example" -ForegroundColor Green
}

# Step 4: Check for Supabase credentials
Write-Host "`n📍 Step 4: Checking Supabase credentials..." -ForegroundColor Yellow

$envContent = Get-Content ".env" -Raw

if ($envContent -match "your-project.supabase.co" -or $envContent -match "your-service-role-key-here") {
    Write-Host "   ⚠️  Supabase credentials not configured!" -ForegroundColor Yellow
    Write-Host "`n   You need to edit .env and add:" -ForegroundColor Cyan
    Write-Host "   - SUPABASE_URL" -ForegroundColor White
    Write-Host "   - SUPABASE_SERVICE_ROLE_KEY" -ForegroundColor White
    Write-Host "`n   Get these from: https://app.supabase.com → Settings → API`n" -ForegroundColor Gray
    
    $openEnv = Read-Host "   Open .env file now? (y/n)"
    if ($openEnv -eq "y") {
        notepad ".env"
    }
} else {
    Write-Host "   ✅ Supabase credentials found in .env" -ForegroundColor Green
}

# Step 5: Check Qdrant
Write-Host "`n📍 Step 5: Checking Qdrant..." -ForegroundColor Yellow

try {
    $qdrantTest = Invoke-WebRequest -Uri "http://localhost:6333/collections" -Method Get -TimeoutSec 2 -ErrorAction SilentlyContinue
    Write-Host "   ✅ Qdrant is running on http://localhost:6333" -ForegroundColor Green
} catch {
    Write-Host "   ⚠️  Qdrant not running" -ForegroundColor Yellow
    Write-Host "   To start Qdrant:" -ForegroundColor Gray
    Write-Host "   → docker run -d -p 6333:6333 qdrant/qdrant`n" -ForegroundColor White
    
    $startQdrant = Read-Host "   Start Qdrant now? (y/n)"
    if ($startQdrant -eq "y") {
        Write-Host "   Starting Qdrant container..." -ForegroundColor Gray
        docker run -d -p 6333:6333 --name qdrant qdrant/qdrant
        if ($LASTEXITCODE -eq 0) {
            Write-Host "   ✅ Qdrant started!" -ForegroundColor Green
            Start-Sleep -Seconds 3
        } else {
            Write-Host "   ⚠️  Failed to start Qdrant. Install Docker first." -ForegroundColor Yellow
        }
    }
}

# Step 6: Run test
Write-Host "`n📍 Step 6: Ready to test!" -ForegroundColor Yellow
Write-Host "============================================================`n" -ForegroundColor Cyan

Write-Host "✅ SETUP COMPLETE!`n" -ForegroundColor Green

Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Edit .env with your Supabase credentials (if not done)" -ForegroundColor White
Write-Host "2. Run: " -NoNewline -ForegroundColor White
Write-Host "python test_crawler.py" -ForegroundColor Yellow
Write-Host "3. If test works, run: " -NoNewline -ForegroundColor White
Write-Host "python run_fivestar_crawler.py`n" -ForegroundColor Yellow

$runTest = Read-Host "Run test crawler now? (y/n)"
if ($runTest -eq "y") {
    Write-Host "`n============================================================" -ForegroundColor Cyan
    Write-Host "🧪 RUNNING TEST CRAWLER" -ForegroundColor Cyan
    Write-Host "============================================================`n" -ForegroundColor Cyan
    
    python test_crawler.py
} else {
    Write-Host "`nSetup complete! Run 'python test_crawler.py' when ready.`n" -ForegroundColor Green
}









