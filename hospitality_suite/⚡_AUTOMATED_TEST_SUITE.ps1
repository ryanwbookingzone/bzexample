# ⚡ AUTOMATED TEST SUITE FOR HOSPITALITY SUITE
# Comprehensive testing script

Write-Host "🧪 HOSPITALITY SUITE - AUTOMATED TEST SUITE" -ForegroundColor Cyan
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:3000"
$testResults = @()

# Function to test endpoint
function Test-Endpoint {
    param(
        [string]$Name,
        [string]$Url,
        [int]$ExpectedStatus = 200
    )
    
    Write-Host "Testing: $Name..." -NoNewline
    
    try {
        $response = Invoke-WebRequest -Uri "$baseUrl$Url" -Method Get -TimeoutSec 10 -UseBasicParsing
        
        if ($response.StatusCode -eq $ExpectedStatus) {
            Write-Host " ✅ PASS" -ForegroundColor Green
            return @{
                Name = $Name
                Status = "PASS"
                StatusCode = $response.StatusCode
            }
        } else {
            Write-Host " ❌ FAIL (Status: $($response.StatusCode))" -ForegroundColor Red
            return @{
                Name = $Name
                Status = "FAIL"
                StatusCode = $response.StatusCode
            }
        }
    }
    catch {
        Write-Host " ❌ FAIL (Error: $($_.Exception.Message))" -ForegroundColor Red
        return @{
            Name = $Name
            Status = "FAIL"
            Error = $_.Exception.Message
        }
    }
}

# Check if server is running
Write-Host "Checking if server is running..." -NoNewline
try {
    $ping = Invoke-WebRequest -Uri $baseUrl -Method Get -TimeoutSec 5 -UseBasicParsing
    Write-Host " ✅ Server is running" -ForegroundColor Green
}
catch {
    Write-Host " ❌ Server not responding!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please start the development server first:" -ForegroundColor Yellow
    Write-Host "  cd hospitality_suite\erp-frontend" -ForegroundColor Gray
    Write-Host "  npm run dev" -ForegroundColor Gray
    Write-Host ""
    exit 1
}

Write-Host ""
Write-Host "🧪 RUNNING TESTS..." -ForegroundColor Cyan
Write-Host "==================" -ForegroundColor Cyan
Write-Host ""

# Test public pages
Write-Host "📄 Public Pages:" -ForegroundColor Yellow
$testResults += Test-Endpoint "Homepage" "/"
$testResults += Test-Endpoint "Login Page" "/login"
$testResults += Test-Endpoint "Public Booking" "/book"
Write-Host ""

# Test hospitality pages
Write-Host "🏨 Hospitality Pages:" -ForegroundColor Yellow
$testResults += Test-Endpoint "Bookings List" "/bookings"
$testResults += Test-Endpoint "New Booking" "/bookings/new"
$testResults += Test-Endpoint "Calendar" "/bookings/calendar"
$testResults += Test-Endpoint "Customers" "/customers"
$testResults += Test-Endpoint "Staff" "/staff"
$testResults += Test-Endpoint "Events" "/events"
Write-Host ""

# Test F&B pages
Write-Host "🍕 Food & Beverage:" -ForegroundColor Yellow
$testResults += Test-Endpoint "POS" "/pos"
$testResults += Test-Endpoint "KDS" "/kds"
$testResults += Test-Endpoint "Kitchen" "/kitchen"
Write-Host ""

# Test operations pages
Write-Host "🔧 Operations:" -ForegroundColor Yellow
$testResults += Test-Endpoint "Maintenance" "/maintenance"
$testResults += Test-Endpoint "Waitlist" "/waitlist"
$testResults += Test-Endpoint "Multi-Venue" "/multi-venue"
$testResults += Test-Endpoint "Analytics" "/analytics"
Write-Host ""

# Test API endpoints
Write-Host "🔌 API Endpoints:" -ForegroundColor Yellow
$testResults += Test-Endpoint "Activities API" "/api/activities"
$testResults += Test-Endpoint "Addons API" "/api/addons"
$testResults += Test-Endpoint "Bookings API" "/api/bookings"
$testResults += Test-Endpoint "Customers API" "/api/customers"
$testResults += Test-Endpoint "Staff API" "/api/staff"
Write-Host ""

# Calculate results
$totalTests = $testResults.Count
$passedTests = ($testResults | Where-Object { $_.Status -eq "PASS" }).Count
$failedTests = $totalTests - $passedTests
$passRate = [math]::Round(($passedTests / $totalTests) * 100, 2)

# Display summary
Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "📊 TEST RESULTS SUMMARY" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Total Tests:    $totalTests" -ForegroundColor White
Write-Host "Passed:         $passedTests" -ForegroundColor Green
Write-Host "Failed:         $failedTests" -ForegroundColor $(if ($failedTests -gt 0) { "Red" } else { "Green" })
Write-Host "Pass Rate:      $passRate%" -ForegroundColor $(if ($passRate -ge 90) { "Green" } elseif ($passRate -ge 70) { "Yellow" } else { "Red" })
Write-Host ""

if ($failedTests -gt 0) {
    Write-Host "❌ FAILED TESTS:" -ForegroundColor Red
    $testResults | Where-Object { $_.Status -eq "FAIL" } | ForEach-Object {
        Write-Host "   • $($_.Name)" -ForegroundColor Red
    }
    Write-Host ""
}

if ($passRate -eq 100) {
    Write-Host "🎊 ALL TESTS PASSED!" -ForegroundColor Green
    Write-Host "✅ Application is working perfectly!" -ForegroundColor Green
} elseif ($passRate -ge 90) {
    Write-Host "✅ Most tests passed!" -ForegroundColor Yellow
    Write-Host "⚠️  Check failed tests above" -ForegroundColor Yellow
} else {
    Write-Host "❌ Many tests failed!" -ForegroundColor Red
    Write-Host "🔧 Please fix issues before deploying" -ForegroundColor Red
}

Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

# Save results to file
$timestamp = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"
$reportFile = "test-results-$timestamp.json"
$testResults | ConvertTo-Json | Set-Content $reportFile
Write-Host "📄 Full report saved to: $reportFile" -ForegroundColor Gray
Write-Host ""

