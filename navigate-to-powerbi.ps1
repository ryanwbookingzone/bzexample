# Navigate to Power BI Sign In
Write-Host "🌐 Opening Power BI sign-in page in your automation Chrome..."
Write-Host ""

# First, navigate to the sign-in page
Start-Process "http://localhost:9222/json" -WindowStyle Hidden

# Give instructions
Write-Host "📋 IN YOUR CHROME WINDOW:"
Write-Host "1. Copy and paste this URL:"
Write-Host ""
Write-Host "   https://app.powerbi.com/singleSignOn"
Write-Host ""
Write-Host "2. This will take you to Microsoft sign-in"
Write-Host "3. Enter email: ryanw@bookingzone.com"
Write-Host "4. Enter password: aAmerica1!2@3#"
Write-Host "5. After login, paste this URL:"
Write-Host ""
Write-Host "   https://app.powerbi.com/groups/b88be397-d95c-4c0b-8d9e-bde07eaf70bd/reports/create?datasetId=a2bc7733-838a-42a5-982d-817a994b3038"
Write-Host ""
Write-Host "6. Wait for the report editor to load"
Write-Host "7. Then say 'ready'"
Write-Host ""
Write-Host "════════════════════════════════════════════════"

