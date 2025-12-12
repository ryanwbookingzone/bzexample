# Check status of both parallel installations

Write-Host "=" -ForegroundColor Cyan -NoNewline
Write-Host ("=" * 78) -ForegroundColor Cyan
Write-Host "  PARALLEL INSTALLATION STATUS CHECK" -ForegroundColor White -BackgroundColor DarkCyan
Write-Host ("=" * 80) -ForegroundColor Cyan
Write-Host ""

# Check Docker installation
Write-Host "🐳 DOCKER INSTALLATION:" -ForegroundColor Cyan
Write-Host ""

$dockerRunning = docker ps --format "{{.Names}}" | Select-String "frappe-server"
if ($dockerRunning) {
    Write-Host "  ✅ Container Status: RUNNING" -ForegroundColor Green
    
    # Check bench directory
    $benchCheck = docker exec frappe-server bash -c "ls -la /home/frappe/frappe-bench/apps 2>/dev/null" 2>$null
    if ($benchCheck -and $LASTEXITCODE -eq 0) {
        Write-Host "  ✅ Bench initialized" -ForegroundColor Green
        
        # Count apps
        $appCount = docker exec frappe-server bash -c "ls /home/frappe/frappe-bench/apps 2>/dev/null | wc -l" 2>$null
        Write-Host "  📦 Apps installed: $appCount" -ForegroundColor White
        
        # List apps
        $apps = docker exec frappe-server bash -c "ls /home/frappe/frappe-bench/apps 2>/dev/null" 2>$null
        if ($apps) {
            Write-Host "     $apps" -ForegroundColor Gray
        }
        
        # Check for site
        $siteCheck = docker exec frappe-server bash -c "ls /home/frappe/frappe-bench/sites/hospitality-one.local 2>/dev/null" 2>$null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "  ✅ Site created: hospitality-one.local" -ForegroundColor Green
        } else {
            Write-Host "  ⏳ Site: Not created yet" -ForegroundColor Yellow
        }
    } else {
        Write-Host "  ⏳ Status: Initializing bench..." -ForegroundColor Yellow
        Write-Host "     (This takes 5-10 minutes)" -ForegroundColor Gray
    }
    
    # Show recent logs
    Write-Host ""
    Write-Host "  📋 Recent logs:" -ForegroundColor White
    $logs = docker logs frappe-server --tail 5 2>$null
    if ($logs) {
        $logs | ForEach-Object { Write-Host "     $_" -ForegroundColor Gray }
    } else {
        Write-Host "     No logs yet" -ForegroundColor Gray
    }
} else {
    Write-Host "  ❌ Container not running" -ForegroundColor Red
}

Write-Host ""
Write-Host ("-" * 80) -ForegroundColor DarkGray
Write-Host ""

# Check WSL Easy Install
Write-Host "🐧 WSL EASY INSTALL:" -ForegroundColor Cyan
Write-Host ""

$wslProcesses = wsl -d Ubuntu bash -c "ps aux | grep -E '(bench|python.*install\.py)' | grep -v grep" 2>$null
if ($wslProcesses) {
    Write-Host "  ⏳ Status: Installation running" -ForegroundColor Yellow
    Write-Host "     Process count: $($wslProcesses.Count)" -ForegroundColor Gray
} else {
    Write-Host "  ℹ️  Status: Not started / completed" -ForegroundColor White
}

# Check if bench exists in WSL
$wslBenchCheck = wsl -d Ubuntu bash -c "sudo -u frappe ls -la /home/frappe/frappe-bench/apps 2>/dev/null" 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "  ✅ Bench initialized in WSL" -ForegroundColor Green
    
    $wslAppCount = wsl -d Ubuntu bash -c "sudo -u frappe ls /home/frappe/frappe-bench/apps 2>/dev/null | wc -l" 2>$null
    Write-Host "  📦 Apps installed: $wslAppCount" -ForegroundColor White
} else {
    Write-Host "  ⏳ Bench not initialized yet" -ForegroundColor Yellow
}

# Check log file
$wslLogExists = wsl -d Ubuntu bash -c "sudo -u frappe test -f /home/frappe/frappe_easy_install.log && echo 'yes' || echo 'no'" 2>$null
if ($wslLogExists -eq "yes") {
    Write-Host ""
    Write-Host "  📋 Recent log entries:" -ForegroundColor White
    $wslLogs = wsl -d Ubuntu bash -c "sudo -u frappe tail -5 /home/frappe/frappe_easy_install.log" 2>$null
    if ($wslLogs) {
        $wslLogs | ForEach-Object { Write-Host "     $_" -ForegroundColor Gray }
    }
}

Write-Host ""
Write-Host ("=" * 80) -ForegroundColor Cyan
Write-Host ""

# Summary
Write-Host "📊 SUMMARY:" -ForegroundColor Cyan
Write-Host ""

if ($benchCheck -or $wslBenchCheck) {
    Write-Host "  ✅ At least one installation is making progress!" -ForegroundColor Green
    Write-Host ""
    Write-Host "  ⏱️  Estimated time remaining: 15-25 minutes" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "  💡 Run this script again in 5 minutes to check progress" -ForegroundColor White
} else {
    Write-Host "  ⏳ Both installations are in early stages" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "  ⏱️  Estimated time remaining: 20-30 minutes" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "  💡 Be patient - bench init takes 5-10 minutes before showing progress" -ForegroundColor White
}

Write-Host ""
Write-Host ("=" * 80) -ForegroundColor Cyan
