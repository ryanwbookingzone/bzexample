# Quick Status Check Script

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "SETUP STATUS CHECK" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$benchExists = wsl -e sh -c "test -d ~/frappe-bench && echo 'YES' || echo 'NO'"
$erpnextExists = wsl -e sh -c "test -d ~/frappe-bench/apps/erpnext && echo 'YES' || echo 'NO'"
$siteExists = wsl -e sh -c "test -d ~/frappe-bench/sites/hospitality-one.local && echo 'YES' || echo 'NO'"

Write-Host "Frappe Bench:     " -NoNewline
if ($benchExists -eq "YES") {
    Write-Host "✅ Created" -ForegroundColor Green
} else {
    Write-Host "⏳ Not created yet" -ForegroundColor Yellow
}

Write-Host "ERPNext:          " -NoNewline
if ($erpnextExists -eq "YES") {
    Write-Host "✅ Downloaded" -ForegroundColor Green
} else {
    Write-Host "⏳ Not downloaded yet" -ForegroundColor Yellow
}

Write-Host "Site:             " -NoNewline
if ($siteExists -eq "YES") {
    Write-Host "✅ Created" -ForegroundColor Green
} else {
    Write-Host "⏳ Not created yet" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "To check setup logs:" -ForegroundColor Cyan
Write-Host "  wsl cat /tmp/setup.log" -ForegroundColor White
Write-Host ""
Write-Host "To view running processes:" -ForegroundColor Cyan
Write-Host "  wsl ps aux | grep bench" -ForegroundColor White
Write-Host ""

