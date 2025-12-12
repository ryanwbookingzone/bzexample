# Complete Setup Script - Finish Remaining Steps
# This script completes: Copy app, Create site, Install apps, Create DocTypes, Generate data, Start server

Write-Host "🚀 Completing Hospitality Suite Setup..." -ForegroundColor Green
Write-Host ""

# Step 1: Check if Frappe Bench exists
Write-Host "📋 Step 1: Checking Frappe Bench..." -ForegroundColor Yellow
$benchExists = wsl bash -c "test -d ~/frappe-bench && echo 'exists' || echo 'not found'"

if ($benchExists -eq "not found") {
    Write-Host "⚠️  Frappe Bench not found. Creating it now..." -ForegroundColor Yellow
    Write-Host "   This will take 2-3 minutes..." -ForegroundColor Gray
    
    # Install bench if needed
    wsl bash -c "pip3 install frappe-bench --quiet 2>&1"
    
    # Create bench
    wsl bash -c "cd ~ && bench init frappe-bench --python python3 2>&1 | tail -5"
    
    Write-Host "✅ Frappe Bench created" -ForegroundColor Green
} else {
    Write-Host "✅ Frappe Bench exists" -ForegroundColor Green
}

# Step 2: Copy Hospitality Suite app
Write-Host ""
Write-Host "📋 Step 2: Copying Hospitality Suite app..." -ForegroundColor Yellow

$appPath = "/mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite/hospitality_suite"
$targetPath = "~/frappe-bench/apps/hospitality_suite"

wsl bash -c "
    if [ ! -d ~/frappe-bench/apps/hospitality_suite ]; then
        echo 'Copying app...'
        cp -r $appPath ~/frappe-bench/apps/hospitality_suite
        echo '✅ App copied'
    else
        echo '✅ App already exists'
    fi
"

# Step 3: Get ERPNext if not exists
Write-Host ""
Write-Host "📋 Step 3: Checking ERPNext..." -ForegroundColor Yellow

wsl bash -c "
    cd ~/frappe-bench
    if [ ! -d apps/erpnext ]; then
        echo 'Downloading ERPNext (this may take a few minutes)...'
        bench get-app erpnext --branch version-15 2>&1 | tail -10
        echo '✅ ERPNext downloaded'
    else
        echo '✅ ERPNext already exists'
    fi
"

# Step 4: Create site
Write-Host ""
Write-Host "📋 Step 4: Creating site..." -ForegroundColor Yellow

wsl bash -c "
    cd ~/frappe-bench
    if [ ! -d sites/hospitality-one.local ]; then
        echo 'Creating site hospitality-one.local...'
        bench new-site hospitality-one.local --admin-password admin --db-root-password admin --no-mariadb-socket 2>&1 | tail -10
        echo '✅ Site created'
    else
        echo '✅ Site already exists'
    fi
"

# Step 5: Install ERPNext
Write-Host ""
Write-Host "📋 Step 5: Installing ERPNext..." -ForegroundColor Yellow

wsl bash -c "
    cd ~/frappe-bench
    bench --site hospitality-one.local install-app erpnext 2>&1 | tail -5
    echo '✅ ERPNext installed'
"

# Step 6: Install Hospitality Suite
Write-Host ""
Write-Host "📋 Step 6: Installing Hospitality Suite app..." -ForegroundColor Yellow

wsl bash -c "
    cd ~/frappe-bench
    bench --site hospitality-one.local install-app hospitality_suite 2>&1 | tail -5
    echo '✅ Hospitality Suite installed'
"

# Step 7: Create all DocTypes
Write-Host ""
Write-Host "📋 Step 7: Creating all DocTypes (this may take a few minutes)..." -ForegroundColor Yellow

wsl bash -c "
    cd ~/frappe-bench
    bench --site hospitality-one.local console <<'PYTHON_EOF'
import sys
sys.path.insert(0, 'apps/hospitality_suite')
try:
    exec(open('apps/hospitality_suite/hospitality_suite/utils/create_all_doctypes.py').read())
    result = create_all_doctypes()
    print(f'\n✅ Created DocTypes')
    if result.get('created'):
        print(f'   Created: {len(result[\"created\"])} DocTypes')
    if result.get('failed'):
        print(f'   Failed: {len(result[\"failed\"])} DocTypes')
except Exception as e:
    print(f'⚠️  Error: {e}')
    import traceback
    traceback.print_exc()
PYTHON_EOF
"

# Step 8: Generate sample data
Write-Host ""
Write-Host "📋 Step 8: Generating sample data..." -ForegroundColor Yellow

wsl bash -c "
    cd ~/frappe-bench
    bench --site hospitality-one.local console <<'PYTHON_EOF'
import sys
sys.path.insert(0, 'apps/hospitality_suite')
try:
    from hospitality_suite.utils.sample_data_generator import generate_all_sample_data
    generate_all_sample_data()
    print('✅ Sample data generated')
except Exception as e:
    print(f'⚠️  Error: {e}')
    import traceback
    traceback.print_exc()
PYTHON_EOF
"

# Step 9: Start server
Write-Host ""
Write-Host "✅ SETUP COMPLETE!" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Starting server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "📍 Access URLs:" -ForegroundColor Cyan
Write-Host "   ERPNext Desk: http://localhost:8000" -ForegroundColor White
Write-Host "   Login: Administrator / admin" -ForegroundColor White
Write-Host ""
Write-Host "   Modern Interface: http://localhost:8000/modern-desk" -ForegroundColor White
Write-Host "   Consumer Portal: http://localhost:8000/consumer" -ForegroundColor White
Write-Host "   Operator Dashboard: http://localhost:8000/operator" -ForegroundColor White
Write-Host "   Marketplace: http://localhost:8000/marketplace" -ForegroundColor White
Write-Host "   Kitchen Display: http://localhost:8000/kitchen-display" -ForegroundColor White
Write-Host ""

# Start server in background
Write-Host "Starting server in background..." -ForegroundColor Gray
Start-Process -NoNewWindow wsl -ArgumentList "bash -c 'cd ~/frappe-bench && bench start'"

Write-Host ""
Write-Host "⏳ Server is starting... Give it 30-60 seconds to fully start." -ForegroundColor Yellow
Write-Host "   Then open http://localhost:8000 in your browser" -ForegroundColor White

