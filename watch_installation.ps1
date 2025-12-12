# Watch Frappe Installation Progress

Write-Host "🔍 Monitoring Frappe Installation..." -ForegroundColor Cyan
Write-Host ""

while ($true) {
    Clear-Host
    Write-Host "═══════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host "  FRAPPE INSTALLATION MONITOR" -ForegroundColor White
    Write-Host "═══════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host ""
    
    # Check container status
    $containerStatus = docker ps --format "{{.Status}}" --filter "name=frappe-server"
    if ($containerStatus) {
        Write-Host "✅ Container: RUNNING ($containerStatus)" -ForegroundColor Green
    } else {
        Write-Host "❌ Container: NOT RUNNING" -ForegroundColor Red
        break
    }
    
    Write-Host ""
    Write-Host "📋 Recent logs:" -ForegroundColor Yellow
    Write-Host "─────────────────────────────────────────────────────────────────" -ForegroundColor DarkGray
    $logs = docker logs frappe-server --tail 20 2>&1
    $logs | ForEach-Object { 
        if ($_ -match "Step \d+:") {
            Write-Host $_ -ForegroundColor Cyan
        } elseif ($_ -match "COMPLETE|SUCCESS|✅") {
            Write-Host $_ -ForegroundColor Green
        } elseif ($_ -match "ERROR|FAILED|❌") {
            Write-Host $_ -ForegroundColor Red
        } else {
            Write-Host $_ -ForegroundColor Gray
        }
    }
    Write-Host "─────────────────────────────────────────────────────────────────" -ForegroundColor DarkGray
    
    Write-Host ""
    
    # Check for completion
    $complete = docker exec frappe-server bash -c "ls /home/frappe/frappe-bench/sites/hospitality-one.local 2>/dev/null" 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "🎉 INSTALLATION COMPLETE!" -ForegroundColor Green
        Write-Host ""
        Write-Host "To start Frappe:" -ForegroundColor Yellow
        Write-Host "  docker exec -it frappe-server bash -c 'cd /home/frappe/frappe-bench && bench start'" -ForegroundColor White
        Write-Host ""
        Write-Host "Access at: http://localhost:8000" -ForegroundColor Cyan
        Write-Host "Login: Administrator / admin" -ForegroundColor White
        break
    }
    
    # Check running processes
    $processCount = docker exec frappe-server bash -c "ps aux | grep -E '(bench|git|npm|pip)' | grep -v grep | wc -l" 2>$null
    if ($processCount -gt 0) {
        Write-Host "⚙️  Active processes: $processCount" -ForegroundColor Yellow
    } else {
        Write-Host "⚠️  No active installation processes detected" -ForegroundColor Yellow
    }
    
    Write-Host ""
    Write-Host "Refreshing in 10 seconds... (Ctrl+C to exit)" -ForegroundColor DarkGray
    Start-Sleep -Seconds 10
}

