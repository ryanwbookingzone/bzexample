# Simple Power BI Token Getter
# This uses the official PowerShell module which is more reliable

Write-Host "Power BI Token Generator" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

# Check if Power BI module is installed
if (-not (Get-Module -ListAvailable -Name MicrosoftPowerBIMgmt)) {
    Write-Host "Installing Power BI PowerShell module..." -ForegroundColor Yellow
    Install-Module -Name MicrosoftPowerBIMgmt -Force -AllowClobber -Scope CurrentUser
    Write-Host "Module installed!" -ForegroundColor Green
    Write-Host ""
}

# Import module
Import-Module MicrosoftPowerBIMgmt

Write-Host "Connecting to Power BI..." -ForegroundColor Cyan
Write-Host "A browser window will open for authentication." -ForegroundColor Yellow
Write-Host ""

# Connect to Power BI
try {
    Connect-PowerBIServiceAccount | Out-Null
    Write-Host "Authentication successful!" -ForegroundColor Green
    Write-Host ""
    
    # Get the token
    $token = (Get-PowerBIAccessToken).Authorization.Replace("Bearer ", "")
    
    Write-Host "==================================================" -ForegroundColor Green
    Write-Host "YOUR POWER BI ACCESS TOKEN:" -ForegroundColor Green
    Write-Host "==================================================" -ForegroundColor Green
    Write-Host ""
    Write-Host $token -ForegroundColor White
    Write-Host ""
    Write-Host "==================================================" -ForegroundColor Green
    Write-Host ""
    
    # Save to file
    $token | Out-File "PowerBI-Token.txt" -Encoding UTF8
    Write-Host "Token saved to: PowerBI-Token.txt" -ForegroundColor Cyan
    Write-Host ""
    
    # Copy to clipboard
    Set-Clipboard -Value $token
    Write-Host "Token copied to clipboard!" -ForegroundColor Green
    Write-Host ""
    
    Write-Host "NEXT STEPS:" -ForegroundColor Yellow
    Write-Host "1. Open AI-Report-Builder.html from your Desktop" -ForegroundColor White
    Write-Host "2. Find the line with YOUR_ACCESS_TOKEN_HERE" -ForegroundColor White
    Write-Host "3. Replace it with the token (press Ctrl+V to paste)" -ForegroundColor White
    Write-Host "4. Save the file" -ForegroundColor White
    Write-Host "5. Double-click the HTML file to open it" -ForegroundColor White
    Write-Host ""
    
    Write-Host "Token expires in approximately 1 hour." -ForegroundColor Yellow
    Write-Host ""
    
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please make sure you have access to Power BI Service." -ForegroundColor Yellow
}

Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown')
