# ===================================
# ENVIRONMENT SETUP SCRIPT
# Run this to create your .env.local file
# ===================================

Write-Host "🚀 BookingZone Hospitality Suite - Environment Setup" -ForegroundColor Cyan
Write-Host ""

# Check if .env.local already exists
if (Test-Path ".env.local") {
    Write-Host "⚠️  .env.local already exists!" -ForegroundColor Yellow
    $overwrite = Read-Host "Do you want to overwrite it? (y/n)"
    if ($overwrite -ne "y") {
        Write-Host "❌ Setup cancelled." -ForegroundColor Red
        exit
    }
}

Write-Host ""
Write-Host "📝 Setting up Supabase configuration..." -ForegroundColor Green
Write-Host ""
Write-Host "You'll need to:"
Write-Host "1. Go to https://supabase.com and create a free project (or use existing)"
Write-Host "2. Get your Project URL and Anon Key from: Project Settings > API"
Write-Host ""

$supabaseUrl = Read-Host "Enter your SUPABASE_URL (https://xxx.supabase.co)"
$supabaseKey = Read-Host "Enter your SUPABASE_ANON_KEY"

Write-Host ""
Write-Host "✅ Creating .env.local file..." -ForegroundColor Green

$envContent = @"
# ===================================
# HOSPITALITY PLATFORM - ENVIRONMENT VARIABLES
# Generated on $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")
# ===================================

# ===================================
# SUPABASE CONFIGURATION (Required for GameCard RFID System)
# ===================================
NEXT_PUBLIC_SUPABASE_URL=$supabaseUrl
NEXT_PUBLIC_SUPABASE_ANON_KEY=$supabaseKey

# RFID Bridge (Optional - for physical RFID reader integration)
NEXT_PUBLIC_RFID_BRIDGE_URL=ws://localhost:8080

# Frappe Backend (ERP System)
NEXT_PUBLIC_FRAPPE_URL=http://localhost:8000
FRAPPE_API_KEY=your_frappe_api_key_here
FRAPPE_API_SECRET=your_frappe_api_secret_here

# ===================================
# PAYMENT GATEWAYS
# ===================================

# DataCap Payment Gateway
DATACAP_MERCHANT_ID=TEST_MERCHANT
DATACAP_API_KEY=test_datacap_key_12345
DATACAP_TERMINAL_ID=TERMINAL01
DATACAP_API_URL=https://sandbox.datacap.com/api/v1
DATACAP_ENABLED=true

# Magensa Payment Gateway
MAGENSA_MERCHANT_ID=TEST_MAGENSA
MAGENSA_API_KEY=test_magensa_key_67890
MAGENSA_API_URL=https://sandbox.magensa.net/api/v1
MAGENSA_ENABLED=true

# Stripe (Optional)
STRIPE_SECRET_KEY=sk_test_51234567890abcdef
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51234567890abcdef
STRIPE_ENABLED=false

# Square (Optional)
SQUARE_ACCESS_TOKEN=EAAAl1234567890
SQUARE_LOCATION_ID=L1234567890
SQUARE_ENABLED=false

# ===================================
# APPLICATION SETTINGS
# ===================================
NEXT_PUBLIC_APP_NAME="BookingZone"
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development

# ===================================
# AUTHENTICATION (NextAuth)
# ===================================
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=change_this_to_a_random_32_char_string

# ===================================
# FRAPPE BACKEND CONNECTION
# ===================================
FRAPPE_API_URL=http://localhost:8000
FRAPPE_API_KEY=your_frappe_api_key_here
FRAPPE_API_SECRET=your_frappe_api_secret_here
"@

$envContent | Out-File -FilePath ".env.local" -Encoding UTF8

Write-Host ""
Write-Host "✅ Environment file created successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Restart your development server (npm run dev)"
Write-Host "2. The GameCard page should now work without errors"
Write-Host "3. You can edit .env.local manually to add more configuration"
Write-Host ""
Write-Host "🎉 Setup complete!" -ForegroundColor Green







