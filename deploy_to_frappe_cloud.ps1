# ============================================================
# BookingZone Hospitality - Frappe Cloud Deployment Script
# Creates ALL DocTypes programmatically via REST API
# ============================================================

$headers = @{
    "Authorization" = "token 1361fca71dab116:a5072ed7d0c86ca"
    "Content-Type" = "application/json"
}

$baseUrl = "https://bzone.v.erpnext.com"

function Create-DocType {
    param([string]$json)
    
    try {
        $result = Invoke-RestMethod -Uri "$baseUrl/api/resource/DocType" -Method Post -Headers $headers -Body $json
        Write-Host "✅ Created: $($result.data.name)" -ForegroundColor Green
        return $true
    } catch {
        $error_msg = $_.ErrorDetails.Message
        if ($error_msg -match "DuplicateEntryError" -or $error_msg -match "already exists") {
            Write-Host "⏭️  Already exists, skipping..." -ForegroundColor Yellow
            return $true
        } else {
            Write-Host "❌ Error: $error_msg" -ForegroundColor Red
            return $false
        }
    }
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  BOOKINGZONE HOSPITALITY DEPLOYMENT" -ForegroundColor Cyan  
Write-Host "  Target: $baseUrl" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# ============================================================
# 1. CREATE ROOM TYPE DOCTYPE (dependency for Hotel Room)
# ============================================================
Write-Host "📦 Creating Room Type DocType..." -ForegroundColor Magenta

$roomTypeDoc = @{
    doctype = "DocType"
    name = "Room Type"
    module = "Custom"
    custom = 1
    autoname = "field:room_type_name"
    naming_rule = "By fieldname"
    track_changes = 1
    fields = @(
        @{ fieldname = "room_type_name"; fieldtype = "Data"; label = "Room Type Name"; reqd = 1; unique = 1; in_list_view = 1 }
        @{ fieldname = "description"; fieldtype = "Text"; label = "Description" }
        @{ fieldname = "col_break_1"; fieldtype = "Column Break" }
        @{ fieldname = "base_rate"; fieldtype = "Currency"; label = "Base Rate"; in_list_view = 1 }
        @{ fieldname = "max_occupancy"; fieldtype = "Int"; label = "Max Occupancy"; default = "2" }
        @{ fieldname = "section_break_1"; fieldtype = "Section Break"; label = "Features" }
        @{ fieldname = "bed_type"; fieldtype = "Select"; label = "Bed Type"; options = "King`nQueen`nDouble`nTwin`n2 Queens`n2 Doubles" }
        @{ fieldname = "square_footage"; fieldtype = "Int"; label = "Square Footage" }
        @{ fieldname = "col_break_2"; fieldtype = "Column Break" }
        @{ fieldname = "amenities"; fieldtype = "Text"; label = "Amenities" }
    )
    permissions = @(
        @{ role = "System Manager"; read = 1; write = 1; create = 1; delete = 1 }
        @{ role = "Hotel Manager"; read = 1; write = 1; create = 1; delete = 1 }
        @{ role = "Front Desk Agent"; read = 1 }
    )
} | ConvertTo-Json -Depth 10

Create-DocType -json $roomTypeDoc

# ============================================================
# 2. CREATE RATE PLAN DOCTYPE
# ============================================================
Write-Host "📦 Creating Rate Plan DocType..." -ForegroundColor Magenta

$ratePlanDoc = @{
    doctype = "DocType"
    name = "Rate Plan"
    module = "Custom"
    custom = 1
    autoname = "field:plan_name"
    naming_rule = "By fieldname"
    track_changes = 1
    fields = @(
        @{ fieldname = "plan_name"; fieldtype = "Data"; label = "Plan Name"; reqd = 1; unique = 1; in_list_view = 1 }
        @{ fieldname = "description"; fieldtype = "Text"; label = "Description" }
        @{ fieldname = "col_break_1"; fieldtype = "Column Break" }
        @{ fieldname = "discount_percentage"; fieldtype = "Percent"; label = "Discount %"; default = "0" }
        @{ fieldname = "is_active"; fieldtype = "Check"; label = "Is Active"; default = "1" }
        @{ fieldname = "section_break_1"; fieldtype = "Section Break"; label = "Conditions" }
        @{ fieldname = "min_nights"; fieldtype = "Int"; label = "Min Nights"; default = "1" }
        @{ fieldname = "advance_booking_days"; fieldtype = "Int"; label = "Advance Booking Days" }
        @{ fieldname = "includes_breakfast"; fieldtype = "Check"; label = "Includes Breakfast" }
        @{ fieldname = "is_refundable"; fieldtype = "Check"; label = "Is Refundable"; default = "1" }
    )
    permissions = @(
        @{ role = "System Manager"; read = 1; write = 1; create = 1; delete = 1 }
        @{ role = "Hotel Manager"; read = 1; write = 1; create = 1; delete = 1 }
        @{ role = "Front Desk Agent"; read = 1 }
    )
} | ConvertTo-Json -Depth 10

Create-DocType -json $ratePlanDoc

# ============================================================
# 3. CREATE ADDITIONAL GUEST DOCTYPE (child table)
# ============================================================
Write-Host "📦 Creating Additional Guest DocType (Child Table)..." -ForegroundColor Magenta

$additionalGuestDoc = @{
    doctype = "DocType"
    name = "Additional Guest"
    module = "Custom"
    custom = 1
    istable = 1
    editable_grid = 1
    track_changes = 1
    fields = @(
        @{ fieldname = "guest_name"; fieldtype = "Data"; label = "Guest Name"; reqd = 1; in_list_view = 1 }
        @{ fieldname = "relationship"; fieldtype = "Select"; label = "Relationship"; options = "Spouse`nChild`nFriend`nColleague`nOther"; in_list_view = 1 }
        @{ fieldname = "age"; fieldtype = "Int"; label = "Age"; in_list_view = 1 }
        @{ fieldname = "id_type"; fieldtype = "Select"; label = "ID Type"; options = "Passport`nDriver License`nNational ID" }
        @{ fieldname = "id_number"; fieldtype = "Data"; label = "ID Number" }
    )
    permissions = @(
        @{ role = "System Manager"; read = 1; write = 1; create = 1; delete = 1 }
    )
} | ConvertTo-Json -Depth 10

Create-DocType -json $additionalGuestDoc

# ============================================================
# 4. CREATE GUEST DOCTYPE
# ============================================================
Write-Host "📦 Creating Guest DocType..." -ForegroundColor Magenta

$guestDoc = @{
    doctype = "DocType"
    name = "Guest"
    module = "Custom"
    custom = 1
    autoname = "format:GUEST-{YYYY}-{###}"
    naming_rule = "Expression"
    track_changes = 1
    fields = @(
        @{ fieldname = "guest_id"; fieldtype = "Data"; label = "Guest ID"; read_only = 1; unique = 1 }
        @{ fieldname = "first_name"; fieldtype = "Data"; label = "First Name"; reqd = 1; in_list_view = 1 }
        @{ fieldname = "last_name"; fieldtype = "Data"; label = "Last Name"; reqd = 1; in_list_view = 1 }
        @{ fieldname = "email"; fieldtype = "Data"; label = "Email"; unique = 1; in_list_view = 1 }
        @{ fieldname = "phone"; fieldtype = "Phone"; label = "Phone" }
        @{ fieldname = "col_break_1"; fieldtype = "Column Break" }
        @{ fieldname = "date_of_birth"; fieldtype = "Date"; label = "Date of Birth" }
        @{ fieldname = "nationality"; fieldtype = "Data"; label = "Nationality" }
        @{ fieldname = "id_type"; fieldtype = "Select"; label = "ID Type"; options = "Passport`nDriver License`nNational ID`nOther" }
        @{ fieldname = "id_number"; fieldtype = "Data"; label = "ID Number" }
        @{ fieldname = "section_break_address"; fieldtype = "Section Break"; label = "Address" }
        @{ fieldname = "address_line_1"; fieldtype = "Data"; label = "Address Line 1" }
        @{ fieldname = "address_line_2"; fieldtype = "Data"; label = "Address Line 2" }
        @{ fieldname = "city"; fieldtype = "Data"; label = "City" }
        @{ fieldname = "state"; fieldtype = "Data"; label = "State" }
        @{ fieldname = "col_break_address"; fieldtype = "Column Break" }
        @{ fieldname = "zip_code"; fieldtype = "Data"; label = "ZIP Code" }
        @{ fieldname = "country"; fieldtype = "Data"; label = "Country"; default = "USA" }
        @{ fieldname = "section_break_loyalty"; fieldtype = "Section Break"; label = "Loyalty & Stats" }
        @{ fieldname = "loyalty_tier"; fieldtype = "Select"; label = "Loyalty Tier"; options = "None`nSilver`nGold`nPlatinum`nDiamond"; default = "None" }
        @{ fieldname = "loyalty_points"; fieldtype = "Int"; label = "Loyalty Points"; default = "0" }
        @{ fieldname = "vip"; fieldtype = "Check"; label = "VIP"; default = "0" }
        @{ fieldname = "col_break_loyalty"; fieldtype = "Column Break" }
        @{ fieldname = "lifetime_value"; fieldtype = "Currency"; label = "Lifetime Value"; read_only = 1; default = "0" }
        @{ fieldname = "total_stays"; fieldtype = "Int"; label = "Total Stays"; read_only = 1; default = "0" }
        @{ fieldname = "total_nights"; fieldtype = "Int"; label = "Total Nights"; read_only = 1; default = "0" }
        @{ fieldname = "section_break_preferences"; fieldtype = "Section Break"; label = "Preferences"; collapsible = 1 }
        @{ fieldname = "room_preferences"; fieldtype = "Text"; label = "Room Preferences" }
        @{ fieldname = "dietary_restrictions"; fieldtype = "Text"; label = "Dietary Restrictions" }
        @{ fieldname = "col_break_prefs"; fieldtype = "Column Break" }
        @{ fieldname = "special_needs"; fieldtype = "Text"; label = "Special Needs" }
        @{ fieldname = "do_not_disturb_default"; fieldtype = "Check"; label = "Do Not Disturb (Default)"; default = "0" }
        @{ fieldname = "section_break_notes"; fieldtype = "Section Break"; label = "Notes"; collapsible = 1 }
        @{ fieldname = "notes"; fieldtype = "Text"; label = "Notes" }
    )
    permissions = @(
        @{ role = "System Manager"; read = 1; write = 1; create = 1; delete = 1; email = 1; export = 1; print = 1; report = 1; share = 1 }
        @{ role = "Hotel Manager"; read = 1; write = 1; create = 1; delete = 1; email = 1; export = 1; print = 1; report = 1; share = 1 }
        @{ role = "Front Desk Agent"; read = 1; write = 1; create = 1; email = 1; export = 1; print = 1; report = 1; share = 1 }
    )
} | ConvertTo-Json -Depth 10

Create-DocType -json $guestDoc

# ============================================================
# 5. CREATE HOTEL ROOM DOCTYPE
# ============================================================
Write-Host "📦 Creating Hotel Room DocType..." -ForegroundColor Magenta

$hotelRoomDoc = @{
    doctype = "DocType"
    name = "Hotel Room"
    module = "Custom"
    custom = 1
    autoname = "field:room_number"
    naming_rule = "By fieldname"
    track_changes = 1
    fields = @(
        @{ fieldname = "room_number"; fieldtype = "Data"; label = "Room Number"; reqd = 1; unique = 1; in_list_view = 1 }
        @{ fieldname = "room_type"; fieldtype = "Link"; label = "Room Type"; options = "Room Type"; reqd = 1; in_list_view = 1 }
        @{ fieldname = "floor"; fieldtype = "Int"; label = "Floor" }
        @{ fieldname = "building"; fieldtype = "Data"; label = "Building" }
        @{ fieldname = "col_break_1"; fieldtype = "Column Break" }
        @{ fieldname = "status"; fieldtype = "Select"; label = "Status"; options = "Available`nOccupied`nOut of Order`nMaintenance"; default = "Available"; in_list_view = 1 }
        @{ fieldname = "housekeeping_status"; fieldtype = "Select"; label = "Housekeeping Status"; options = "Vacant Clean`nVacant Dirty`nOccupied Clean`nOccupied Dirty`nDo Not Disturb`nInspection"; default = "Vacant Clean"; in_list_view = 1 }
        @{ fieldname = "section_break_details"; fieldtype = "Section Break"; label = "Room Details" }
        @{ fieldname = "max_occupancy"; fieldtype = "Int"; label = "Max Occupancy"; default = "2" }
        @{ fieldname = "max_adults"; fieldtype = "Int"; label = "Max Adults"; default = "2" }
        @{ fieldname = "max_children"; fieldtype = "Int"; label = "Max Children"; default = "2" }
        @{ fieldname = "col_break_details"; fieldtype = "Column Break" }
        @{ fieldname = "bed_type"; fieldtype = "Select"; label = "Bed Type"; options = "King`nQueen`nDouble`nTwin`n2 Queens`n2 Doubles" }
        @{ fieldname = "view"; fieldtype = "Select"; label = "View"; options = "Pool`nGarden`nCity`nOcean`nMountain`nCourtyard" }
        @{ fieldname = "smoking_allowed"; fieldtype = "Check"; label = "Smoking Allowed"; default = "0" }
        @{ fieldname = "accessible"; fieldtype = "Check"; label = "Accessible (ADA)"; default = "0" }
        @{ fieldname = "section_break_features"; fieldtype = "Section Break"; label = "Features"; collapsible = 1 }
        @{ fieldname = "square_feet"; fieldtype = "Int"; label = "Square Feet" }
        @{ fieldname = "connecting_room"; fieldtype = "Link"; label = "Connecting Room"; options = "Hotel Room" }
        @{ fieldname = "col_break_features"; fieldtype = "Column Break" }
        @{ fieldname = "has_balcony"; fieldtype = "Check"; label = "Has Balcony"; default = "0" }
        @{ fieldname = "has_kitchenette"; fieldtype = "Check"; label = "Has Kitchenette"; default = "0" }
        @{ fieldname = "section_break_notes"; fieldtype = "Section Break"; label = "Notes"; collapsible = 1 }
        @{ fieldname = "notes"; fieldtype = "Text"; label = "Notes" }
    )
    permissions = @(
        @{ role = "System Manager"; read = 1; write = 1; create = 1; delete = 1; email = 1; export = 1; print = 1; report = 1; share = 1 }
        @{ role = "Hotel Manager"; read = 1; write = 1; create = 1; delete = 1; email = 1; export = 1; print = 1; report = 1; share = 1 }
        @{ role = "Front Desk Agent"; read = 1; write = 1; email = 1; export = 1; print = 1; report = 1; share = 1 }
    )
} | ConvertTo-Json -Depth 10

Create-DocType -json $hotelRoomDoc

# ============================================================
# 6. CREATE HOTEL RESERVATION DOCTYPE
# ============================================================
Write-Host "📦 Creating Hotel Reservation DocType..." -ForegroundColor Magenta

$hotelReservationDoc = @{
    doctype = "DocType"
    name = "Hotel Reservation"
    module = "Custom"
    custom = 1
    autoname = "format:RES-{YYYY}-{#####}"
    naming_rule = "Expression"
    track_changes = 1
    editable_grid = 1
    fields = @(
        @{ fieldname = "confirmation_number"; fieldtype = "Data"; label = "Confirmation Number"; read_only = 1; unique = 1; in_list_view = 1 }
        @{ fieldname = "status"; fieldtype = "Select"; label = "Status"; options = "Confirmed`nChecked In`nChecked Out`nCancelled`nNo Show"; default = "Confirmed"; in_list_view = 1 }
        @{ fieldname = "col_break_1"; fieldtype = "Column Break" }
        @{ fieldname = "source"; fieldtype = "Select"; label = "Source"; options = "Direct`nPhone`nWeb`nOTA`nWalk-in"; default = "Direct" }
        @{ fieldname = "ota_name"; fieldtype = "Data"; label = "OTA Name"; depends_on = "eval:doc.source=='OTA'" }
        @{ fieldname = "section_break_guest"; fieldtype = "Section Break"; label = "Guest Information" }
        @{ fieldname = "guest"; fieldtype = "Link"; label = "Guest"; options = "Guest"; reqd = 1; in_list_view = 1 }
        @{ fieldname = "adults"; fieldtype = "Int"; label = "Adults"; default = "1" }
        @{ fieldname = "children"; fieldtype = "Int"; label = "Children"; default = "0" }
        @{ fieldname = "col_break_guest"; fieldtype = "Column Break" }
        @{ fieldname = "guest_email"; fieldtype = "Data"; label = "Guest Email" }
        @{ fieldname = "guest_phone"; fieldtype = "Phone"; label = "Guest Phone" }
        @{ fieldname = "section_break_room"; fieldtype = "Section Break"; label = "Room Details" }
        @{ fieldname = "room_type"; fieldtype = "Link"; label = "Room Type"; options = "Room Type"; reqd = 1; in_list_view = 1 }
        @{ fieldname = "room_number"; fieldtype = "Link"; label = "Room Number"; options = "Hotel Room" }
        @{ fieldname = "col_break_room"; fieldtype = "Column Break" }
        @{ fieldname = "check_in_date"; fieldtype = "Date"; label = "Check-in Date"; reqd = 1; in_list_view = 1 }
        @{ fieldname = "check_out_date"; fieldtype = "Date"; label = "Check-out Date"; reqd = 1 }
        @{ fieldname = "nights"; fieldtype = "Int"; label = "Nights"; read_only = 1 }
        @{ fieldname = "section_break_rate"; fieldtype = "Section Break"; label = "Rate & Charges" }
        @{ fieldname = "rate_plan"; fieldtype = "Link"; label = "Rate Plan"; options = "Rate Plan" }
        @{ fieldname = "nightly_rate"; fieldtype = "Currency"; label = "Nightly Rate" }
        @{ fieldname = "col_break_rate"; fieldtype = "Column Break" }
        @{ fieldname = "total_room_charges"; fieldtype = "Currency"; label = "Total Room Charges"; read_only = 1; default = "0" }
        @{ fieldname = "total_tax"; fieldtype = "Currency"; label = "Total Tax"; read_only = 1; default = "0" }
        @{ fieldname = "total_amount"; fieldtype = "Currency"; label = "Total Amount"; read_only = 1; default = "0" }
        @{ fieldname = "section_break_payment"; fieldtype = "Section Break"; label = "Payment & Deposit" }
        @{ fieldname = "deposit_amount"; fieldtype = "Currency"; label = "Deposit Amount"; default = "0" }
        @{ fieldname = "deposit_paid"; fieldtype = "Check"; label = "Deposit Paid"; default = "0" }
        @{ fieldname = "col_break_payment"; fieldtype = "Column Break" }
        @{ fieldname = "credit_card_authorized"; fieldtype = "Check"; label = "Credit Card Authorized"; default = "0" }
        @{ fieldname = "authorization_code"; fieldtype = "Data"; label = "Authorization Code" }
        @{ fieldname = "section_break_details"; fieldtype = "Section Break"; label = "Additional Details" }
        @{ fieldname = "special_requests"; fieldtype = "Text"; label = "Special Requests" }
        @{ fieldname = "arrival_time"; fieldtype = "Time"; label = "Arrival Time" }
        @{ fieldname = "col_break_details"; fieldtype = "Column Break" }
        @{ fieldname = "additional_guests"; fieldtype = "Table"; label = "Additional Guests"; options = "Additional Guest" }
        @{ fieldname = "section_break_dates"; fieldtype = "Section Break"; label = "System Dates"; collapsible = 1 }
        @{ fieldname = "created_at"; fieldtype = "Datetime"; label = "Created At"; read_only = 1; default = "now" }
        @{ fieldname = "modified_at"; fieldtype = "Datetime"; label = "Modified At"; read_only = 1 }
    )
    permissions = @(
        @{ role = "System Manager"; read = 1; write = 1; create = 1; delete = 1; email = 1; export = 1; print = 1; report = 1; share = 1 }
        @{ role = "Hotel Manager"; read = 1; write = 1; create = 1; delete = 1; email = 1; export = 1; print = 1; report = 1; share = 1 }
        @{ role = "Front Desk Agent"; read = 1; write = 1; create = 1; email = 1; export = 1; print = 1; report = 1; share = 1 }
    )
} | ConvertTo-Json -Depth 10

Create-DocType -json $hotelReservationDoc

Write-Host "`n✅ Hotel Module DocTypes Created!" -ForegroundColor Green

