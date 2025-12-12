# Apply Theme and Build Dashboard Guide
# This script helps apply the Operational Dashboard theme to your Power BI report

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "Entertainment Venue Dashboard Setup" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "✅ MCP Enhanced Your Report With:" -ForegroundColor Green
Write-Host ""
Write-Host "NEW MEASURES ADDED (Total: 13)" -ForegroundColor Yellow
Write-Host "  📊 Total Revenue: `$9,150.00" -ForegroundColor White
Write-Host "  📊 Total Bookings: 25" -ForegroundColor White
Write-Host "  📊 Completed Bookings: 22" -ForegroundColor White
Write-Host "  📊 Completion Rate: 88.0%" -ForegroundColor White
Write-Host "  📊 No-Show Count: 1" -ForegroundColor White
Write-Host "  📊 Cancelled Count: 1" -ForegroundColor White
Write-Host "  📊 Total Guests: 313" -ForegroundColor White
Write-Host "  📊 Average Party Size: 12.5" -ForegroundColor White
Write-Host "  📊 Revenue Per Guest: `$29.20" -ForegroundColor White
Write-Host "  📊 Status Indicator: Performance rating" -ForegroundColor White
Write-Host "  + 3 more venue-specific measures" -ForegroundColor White
Write-Host ""

Write-Host "NEW CALCULATED COLUMNS (3)" -ForegroundColor Yellow
Write-Host "  🔢 Month - Month name from date" -ForegroundColor White
Write-Host "  🔢 DayOfWeek - Day name from date" -ForegroundColor White
Write-Host "  🔢 RevenuePerHour - Revenue efficiency" -ForegroundColor White
Write-Host ""

Write-Host "NEW TABLES (1)" -ForegroundColor Yellow
Write-Host "  📋 VenueTypes - Dimension table for filtering" -ForegroundColor White
Write-Host ""

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "STEP 1: Apply Operational Dashboard Theme" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Theme file: operational-dashboard-theme.json" -ForegroundColor Yellow
Write-Host "Location: C:\Users\ryanw\Downloads\bookingzone\powerbi-themes\" -ForegroundColor Gray
Write-Host ""

Write-Host "TO APPLY THE THEME IN POWER BI DESKTOP:" -ForegroundColor White
Write-Host ""
Write-Host "1. In Power BI Desktop, click the 'View' tab (top ribbon)" -ForegroundColor White
Write-Host "2. Click 'Themes' dropdown button" -ForegroundColor White
Write-Host "3. Click 'Browse for themes'" -ForegroundColor White
Write-Host "4. Navigate to: C:\Users\ryanw\Downloads\bookingzone\powerbi-themes\" -ForegroundColor White
Write-Host "5. Select: operational-dashboard-theme.json" -ForegroundColor White
Write-Host "6. Click 'Open'" -ForegroundColor White
Write-Host ""
Write-Host "✨ Theme will apply instantly!" -ForegroundColor Green
Write-Host ""

Write-Host "Press Enter to open the themes folder..." -ForegroundColor Yellow
$null = Read-Host

# Open the themes folder
explorer.exe "C:\Users\ryanw\Downloads\bookingzone\powerbi-themes\"

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "STEP 2: Build Your Dashboard" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "DASHBOARD LAYOUT (Use Report Canvas):" -ForegroundColor Yellow
Write-Host ""

Write-Host "📊 TOP ROW - KPI CARDS (4 cards across)" -ForegroundColor White
Write-Host "  1. Total Revenue card" -ForegroundColor Gray
Write-Host "  2. Total Bookings card" -ForegroundColor Gray
Write-Host "  3. Completion Rate card" -ForegroundColor Gray
Write-Host "  4. Total Guests card" -ForegroundColor Gray
Write-Host ""

Write-Host "📈 MIDDLE ROW - MAIN CHARTS" -ForegroundColor White
Write-Host "  Left: Clustered Column Chart - Revenue by VenueType" -ForegroundColor Gray
Write-Host "  Right: Donut Chart - Bookings by Status" -ForegroundColor Gray
Write-Host ""

Write-Host "📋 BOTTOM ROW - DATA TABLE" -ForegroundColor White
Write-Host "  Full-width table showing all booking details" -ForegroundColor Gray
Write-Host ""

Write-Host "🎛️ LEFT SIDEBAR - FILTERS" -ForegroundColor White
Write-Host "  - VenueType slicer" -ForegroundColor Gray
Write-Host "  - Status slicer" -ForegroundColor Gray
Write-Host "  - Month slicer" -ForegroundColor Gray
Write-Host ""

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "STEP 3: Create Visuals (Quick Start)" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "VISUAL 1: Total Revenue Card" -ForegroundColor Yellow
Write-Host "  1. Insert > Card" -ForegroundColor White
Write-Host "  2. Drag 'Total Revenue' measure to the card" -ForegroundColor White
Write-Host "  3. Resize to ~300px wide" -ForegroundColor White
Write-Host ""

Write-Host "VISUAL 2: Revenue by Venue Chart" -ForegroundColor Yellow
Write-Host "  1. Insert > Clustered Column Chart" -ForegroundColor White
Write-Host "  2. X-axis: VenueType" -ForegroundColor White
Write-Host "  3. Y-axis: Total Revenue" -ForegroundColor White
Write-Host "  4. Title: 'Revenue by Venue Type'" -ForegroundColor White
Write-Host ""

Write-Host "VISUAL 3: Status Breakdown Donut" -ForegroundColor Yellow
Write-Host "  1. Insert > Donut Chart" -ForegroundColor White
Write-Host "  2. Legend: Status" -ForegroundColor White
Write-Host "  3. Values: Total Bookings" -ForegroundColor White
Write-Host "  4. Title: 'Bookings by Status'" -ForegroundColor White
Write-Host ""

Write-Host "VISUAL 4: Detailed Table" -ForegroundColor Yellow
Write-Host "  1. Insert > Table" -ForegroundColor White
Write-Host "  2. Add columns:" -ForegroundColor White
Write-Host "     - BookingDate" -ForegroundColor Gray
Write-Host "     - VenueType" -ForegroundColor Gray
Write-Host "     - PartySize" -ForegroundColor Gray
Write-Host "     - Revenue" -ForegroundColor Gray
Write-Host "     - Status" -ForegroundColor Gray
Write-Host "  3. Enable column sorting" -ForegroundColor White
Write-Host ""

Write-Host "VISUAL 5: VenueType Slicer" -ForegroundColor Yellow
Write-Host "  1. Insert > Slicer" -ForegroundColor White
Write-Host "  2. Field: VenueType" -ForegroundColor White
Write-Host "  3. Style: List" -ForegroundColor White
Write-Host "  4. Position: Left sidebar" -ForegroundColor White
Write-Host ""

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "Theme Colors (Applied Automatically)" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Primary Colors:" -ForegroundColor Yellow
Write-Host "  🟢 Green (#107C10) - Primary/Good status" -ForegroundColor White
Write-Host "  🔵 Blue (#0078D4) - Secondary" -ForegroundColor White
Write-Host "  🟡 Gold (#FFB900) - Warning/Neutral" -ForegroundColor White
Write-Host "  🔴 Red (#E74856) - Alert/Bad status" -ForegroundColor White
Write-Host ""

Write-Host "Typography:" -ForegroundColor Yellow
Write-Host "  📝 Titles: 24pt Segoe UI Bold" -ForegroundColor White
Write-Host "  📝 Cards: 48pt Segoe UI Bold (Green)" -ForegroundColor White
Write-Host "  📝 Labels: 14pt Segoe UI Semibold" -ForegroundColor White
Write-Host ""

Write-Host "Visual Styling:" -ForegroundColor Yellow
Write-Host "  ⬜ White backgrounds with borders" -ForegroundColor White
Write-Host "  🎨 High contrast for readability" -ForegroundColor White
Write-Host "  📐 Large fonts for quick scanning" -ForegroundColor White
Write-Host ""

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "✅ READY TO BUILD!" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. Apply theme using View > Themes > Browse" -ForegroundColor White
Write-Host "  2. Create KPI cards with your new measures" -ForegroundColor White
Write-Host "  3. Add charts and tables as outlined above" -ForegroundColor White
Write-Host "  4. Save your report!" -ForegroundColor White
Write-Host ""

Write-Host "💡 TIP: The theme applies to ALL visuals automatically!" -ForegroundColor Cyan
Write-Host "💡 Use 'Total Revenue', 'Total Bookings', 'Completion Rate' for cards" -ForegroundColor Cyan
Write-Host ""

Write-Host "Press Enter to finish..." -ForegroundColor Yellow
$null = Read-Host

Write-Host ""
Write-Host "🎉 Happy Dashboard Building!" -ForegroundColor Green
Write-Host ""

