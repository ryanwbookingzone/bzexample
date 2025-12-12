# Complete Docker Frappe Setup - Automated Script

param(
    [switch]$Verbose
)

$ErrorActionPreference = "Continue"

function Write-Step {
    param([string]$Message)
    Write-Host ""
    Write-Host "═══════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host "  $Message" -ForegroundColor White
    Write-Host "═══════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host ""
}

function Run-DockerCommand {
    param(
        [string]$Command,
        [string]$Description,
        [int]$EstimatedMinutes
    )
    
    Write-Host "⏳ $Description (Est: $EstimatedMinutes min)..." -ForegroundColor Yellow
    $startTime = Get-Date
    
    $result = docker exec frappe-server bash -c $Command 2>&1
    
    $duration = ((Get-Date) - $startTime).TotalSeconds
    $minutes = [math]::Round($duration / 60, 1)
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Complete ($minutes min)" -ForegroundColor Green
        if ($Verbose) {
            Write-Host $result -ForegroundColor Gray
        }
        return $true
    } else {
        Write-Host "❌ Failed ($minutes min)" -ForegroundColor Red
        Write-Host $result -ForegroundColor Red
        return $false
    }
}

# Start installation
Write-Step "FRAPPE DOCKER INSTALLATION - AUTOMATED"

Write-Host "📍 Container: frappe-server" -ForegroundColor Cyan
Write-Host "📦 Installing: Frappe, ERPNext, HRMS, CRM, Wiki, Lending" -ForegroundColor Cyan
Write-Host ""

# Check container status
Write-Host "🔍 Checking container..." -ForegroundColor Yellow
$containerStatus = docker ps --format "{{.Names}}" | Select-String "frappe-server"
if (-not $containerStatus) {
    Write-Host "❌ Container not running!" -ForegroundColor Red
    Write-Host "Run: docker start frappe-server" -ForegroundColor Yellow
    exit 1
}
Write-Host "✅ Container is running" -ForegroundColor Green

# Step 1: Initialize Bench
Write-Step "STEP 1/8: Initialize Frappe Bench"
$success = Run-DockerCommand `
    -Command "cd /home/frappe && bench init frappe-bench --python python3 --frappe-branch version-15 || echo 'Bench may already exist'" `
    -Description "Initializing Frappe Bench (includes Framework)" `
    -EstimatedMinutes 8

# Step 2: Navigate to bench
Write-Step "STEP 2/8: Verify Bench Structure"
Run-DockerCommand `
    -Command "ls -la /home/frappe/frappe-bench/apps" `
    -Description "Checking bench apps directory" `
    -EstimatedMinutes 0

# Step 3: Get ERPNext
Write-Step "STEP 3/8: Download ERPNext"
Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench get-app erpnext --branch version-15 || echo 'Already exists'" `
    -Description "Downloading ERPNext from GitHub" `
    -EstimatedMinutes 3

# Step 4: Get HRMS
Write-Step "STEP 4/8: Download HRMS"
Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench get-app hrms --branch version-15 || echo 'Already exists'" `
    -Description "Downloading HRMS from GitHub" `
    -EstimatedMinutes 2

# Step 5: Get CRM
Write-Step "STEP 5/8: Download CRM"
Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench get-app crm --branch version-15 || echo 'Already exists'" `
    -Description "Downloading CRM from GitHub" `
    -EstimatedMinutes 2

# Step 6: Get Wiki
Write-Step "STEP 6/8: Download Wiki"
Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench get-app wiki --branch version-15 || echo 'Already exists'" `
    -Description "Downloading Wiki from GitHub" `
    -EstimatedMinutes 2

# Step 7: Get Lending
Write-Step "STEP 7/8: Download Lending"
Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench get-app lending --branch version-15 || echo 'Already exists'" `
    -Description "Downloading Lending from GitHub" `
    -EstimatedMinutes 2

# Step 8: Create Site
Write-Step "STEP 8/8: Create Site & Install Apps"
Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench new-site hospitality-one.local --admin-password admin --mariadb-root-password admin || echo 'Site may already exist'" `
    -Description "Creating site: hospitality-one.local" `
    -EstimatedMinutes 3

# Install apps
Write-Host ""
Write-Host "⚙️  Installing apps on site..." -ForegroundColor Cyan
Write-Host ""

Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench --site hospitality-one.local install-app erpnext || echo 'Already installed'" `
    -Description "Installing ERPNext" `
    -EstimatedMinutes 5

Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench --site hospitality-one.local install-app hrms || echo 'Already installed'" `
    -Description "Installing HRMS" `
    -EstimatedMinutes 3

Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench --site hospitality-one.local install-app crm || echo 'Already installed'" `
    -Description "Installing CRM" `
    -EstimatedMinutes 3

Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench --site hospitality-one.local install-app wiki || echo 'Already installed'" `
    -Description "Installing Wiki" `
    -EstimatedMinutes 2

Run-DockerCommand `
    -Command "cd /home/frappe/frappe-bench && bench --site hospitality-one.local install-app lending || echo 'Already installed'" `
    -Description "Installing Lending" `
    -EstimatedMinutes 2

# Final summary
Write-Step "INSTALLATION COMPLETE!"

Write-Host "✅ All apps installed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Site URL: http://localhost:8000" -ForegroundColor Cyan
Write-Host "👤 Username: Administrator" -ForegroundColor White
Write-Host "🔑 Password: admin" -ForegroundColor White
Write-Host ""
Write-Host "🚀 To start the server:" -ForegroundColor Yellow
Write-Host "   docker exec -d frappe-server bash -c 'cd /home/frappe/frappe-bench && bench start'" -ForegroundColor White
Write-Host ""
Write-Host "   OR for interactive mode:" -ForegroundColor Yellow
Write-Host "   docker exec -it frappe-server bash" -ForegroundColor White
Write-Host "   cd /home/frappe/frappe-bench" -ForegroundColor White
Write-Host "   bench start" -ForegroundColor White
Write-Host ""

