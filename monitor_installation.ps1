# Monitor Frappe Installation Progress

Write-Host "🔍 Monitoring Frappe Installation..." -ForegroundColor Cyan
Write-Host ""

$maxChecks = 60
$checkInterval = 30

for ($i = 1; $i -le $maxChecks; $i++) {
    Write-Host "Check $i/$maxChecks - $(Get-Date -Format 'HH:mm:ss')" -ForegroundColor Gray
    
    $status = wsl -d Ubuntu bash -c "cd /mnt/c/Users/ryanw/Downloads/bookingzone && if [ -d frappe-bench ]; then echo 'BENCH_EXISTS'; ls -d frappe-bench/apps/* 2>/dev/null | wc -l; if [ -d frappe-bench/sites/hospitality-one.local ]; then echo 'SITE_EXISTS'; fi; else echo 'BENCH_NOT_EXISTS'; fi" 2>$null
    
    if ($status -match "BENCH_EXISTS") {
        $appCount = ($status | Select-String "\d+").Matches.Value
        Write-Host "✅ Bench exists - Apps installed: $appCount" -ForegroundColor Green
        
        if ($status -match "SITE_EXISTS") {
            Write-Host "✅ Site created!" -ForegroundColor Green
            Write-Host ""
            Write-Host "🎉 Installation Complete!" -ForegroundColor Cyan
            Write-Host "🚀 Start server: wsl -d Ubuntu bash -c 'cd /mnt/c/Users/ryanw/Downloads/bookingzone/frappe-bench && bench start'" -ForegroundColor White
            break
        }
    } else {
        Write-Host "⏳ Bench creation in progress..." -ForegroundColor Yellow
    }
    
    if ($i -lt $maxChecks) {
        Start-Sleep -Seconds $checkInterval
    }
}

if ($i -eq $maxChecks) {
    Write-Host ""
    Write-Host "⏱️  Installation still running (this is normal - can take 1-2 hours)" -ForegroundColor Yellow
    Write-Host "💡 Check manually: wsl -d Ubuntu bash /mnt/c/Users/ryanw/Downloads/bookingzone/check_status.sh" -ForegroundColor Cyan
}

