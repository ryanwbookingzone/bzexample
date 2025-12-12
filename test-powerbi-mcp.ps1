# Power BI MCP Server Test Script
# This script verifies the Power BI MCP Server installation

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Power BI MCP Server Test" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Test 1: Check if executable exists
Write-Host "[1/5] Checking if MCP server executable exists..." -ForegroundColor Yellow
$exePath = ".\mcp-servers\powerbi-modeling-server\extension\server\powerbi-modeling-mcp.exe"
if (Test-Path $exePath) {
    Write-Host "[OK] Executable found at: $exePath" -ForegroundColor Green
    $fileInfo = Get-Item $exePath
    $fileSizeMB = [math]::Round($fileInfo.Length / 1MB, 2)
    Write-Host "     Size: $fileSizeMB MB" -ForegroundColor Gray
    Write-Host "     Modified: $($fileInfo.LastWriteTime)" -ForegroundColor Gray
} else {
    Write-Host "[ERROR] Executable NOT found" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Test 2: Check if start.bat exists
Write-Host "[2/5] Checking if start.bat exists..." -ForegroundColor Yellow
$batPath = ".\mcp-servers\powerbi-modeling-server\start.bat"
if (Test-Path $batPath) {
    Write-Host "[OK] start.bat found" -ForegroundColor Green
} else {
    Write-Host "[ERROR] start.bat NOT found" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Test 3: Check if cursor_project_settings.json exists
Write-Host "[3/5] Checking Cursor MCP configuration..." -ForegroundColor Yellow
$configPath = ".\cursor_project_settings.json"
if (Test-Path $configPath) {
    Write-Host "[OK] cursor_project_settings.json found" -ForegroundColor Green
    $config = Get-Content $configPath | ConvertFrom-Json
    if ($config.mcpServers.'powerbi-modeling') {
        Write-Host "[OK] Power BI MCP server is configured" -ForegroundColor Green
        Write-Host "     Command: $($config.mcpServers.'powerbi-modeling'.command)" -ForegroundColor Gray
    } else {
        Write-Host "[ERROR] Power BI MCP server NOT configured" -ForegroundColor Red
    }
} else {
    Write-Host "[ERROR] cursor_project_settings.json NOT found" -ForegroundColor Red
}
Write-Host ""

# Test 4: Check for Power BI Desktop
Write-Host "[4/5] Checking for Power BI Desktop..." -ForegroundColor Yellow
$pbiProcess = Get-Process -Name "PBIDesktop" -ErrorAction SilentlyContinue
if ($pbiProcess) {
    Write-Host "[OK] Power BI Desktop is running" -ForegroundColor Green
    Write-Host "     Process ID: $($pbiProcess.Id)" -ForegroundColor Gray
} else {
    Write-Host "[WARNING] Power BI Desktop is NOT running" -ForegroundColor Yellow
    Write-Host "          Start Power BI Desktop to connect to local models" -ForegroundColor Yellow
}
Write-Host ""

# Test 5: Check for existing PBIP projects
Write-Host "[5/5] Checking for Power BI Project files..." -ForegroundColor Yellow
$pbipFiles = Get-ChildItem -Path . -Recurse -Filter "*.pbip" -ErrorAction SilentlyContinue
if ($pbipFiles) {
    Write-Host "[OK] Found $($pbipFiles.Count) PBIP project(s)" -ForegroundColor Green
    foreach ($file in $pbipFiles) {
        Write-Host "     - $($file.Name)" -ForegroundColor Gray
    }
} else {
    Write-Host "[WARNING] No PBIP projects found" -ForegroundColor Yellow
}
Write-Host ""

# Summary
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "SUMMARY" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor White
Write-Host "1. RESTART CURSOR for MCP configuration to take effect" -ForegroundColor Yellow
Write-Host "2. Open Power BI Desktop with a .pbix file" -ForegroundColor White
Write-Host "3. In Cursor: Ctrl+Shift+P then MCP: List Servers" -ForegroundColor White
Write-Host "4. Connect: 'Connect to [filename] in Power BI Desktop'" -ForegroundColor White
Write-Host "5. Test: 'Create a measure called Test with formula 1'" -ForegroundColor White
Write-Host ""
Write-Host "For detailed help: POWERBI_MCP_SETUP_GUIDE.md" -ForegroundColor Cyan
Write-Host ""
