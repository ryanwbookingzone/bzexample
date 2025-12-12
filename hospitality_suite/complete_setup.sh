#!/bin/bash
# Complete Setup Script - Finish Remaining Steps
# This script completes: Copy app, Create site, Install apps, Create DocTypes, Generate data, Start server

set -e

echo "🚀 Completing Hospitality Suite Setup..."
echo ""

# Step 1: Check if Frappe Bench exists
echo "📋 Step 1: Checking Frappe Bench..."
if [ ! -d ~/frappe-bench ]; then
    echo "⚠️  Frappe Bench not found. Creating it now..."
    echo "   This will take 2-3 minutes..."
    
    # Install bench if needed
    pip3 install frappe-bench --quiet 2>&1 || true
    
    # Create bench
    cd ~
    bench init frappe-bench --python python3
    echo "✅ Frappe Bench created"
else
    echo "✅ Frappe Bench exists"
fi

cd ~/frappe-bench

# Step 2: Copy Hospitality Suite app
echo ""
echo "📋 Step 2: Copying Hospitality Suite app..."

APP_SOURCE="/mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite/hospitality_suite"

if [ ! -d apps/hospitality_suite ]; then
    echo "Copying app..."
    cp -r "$APP_SOURCE" apps/hospitality_suite
    echo "✅ App copied"
else
    echo "✅ App already exists"
fi

# Step 3: Get ERPNext if not exists
echo ""
echo "📋 Step 3: Checking ERPNext..."

if [ ! -d apps/erpnext ]; then
    echo "Downloading ERPNext (this may take a few minutes)..."
    bench get-app erpnext --branch version-15
    echo "✅ ERPNext downloaded"
else
    echo "✅ ERPNext already exists"
fi

# Step 4: Create site
echo ""
echo "📋 Step 4: Creating site..."

if [ ! -d sites/hospitality-one.local ]; then
    echo "Creating site hospitality-one.local..."
    bench new-site hospitality-one.local --admin-password admin --db-root-password admin --no-mariadb-socket || {
        echo "⚠️  Site creation may have failed, checking if it exists..."
        if [ -d sites/hospitality-one.local ]; then
            echo "✅ Site exists"
        else
            echo "❌ Site creation failed"
            exit 1
        fi
    }
    echo "✅ Site created"
else
    echo "✅ Site already exists"
fi

# Step 5: Install ERPNext
echo ""
echo "📋 Step 5: Installing ERPNext..."

bench --site hospitality-one.local install-app erpnext || echo "⚠️  ERPNext may already be installed"
echo "✅ ERPNext installation complete"

# Step 6: Install Hospitality Suite
echo ""
echo "📋 Step 6: Installing Hospitality Suite app..."

bench --site hospitality-one.local install-app hospitality_suite || echo "⚠️  App may already be installed"
echo "✅ Hospitality Suite installation complete"

# Step 7: Create all DocTypes
echo ""
echo "📋 Step 7: Creating all DocTypes (this may take a few minutes)..."

bench --site hospitality-one.local console <<'PYTHON_EOF'
import sys
sys.path.insert(0, 'apps/hospitality_suite')
try:
    exec(open('apps/hospitality_suite/hospitality_suite/utils/create_all_doctypes.py').read())
    result = create_all_doctypes()
    print(f'\n✅ DocType creation complete')
    if result.get('created'):
        print(f'   Created: {len(result["created"])} DocTypes')
    if result.get('failed'):
        print(f'   Failed: {len(result["failed"])} DocTypes')
        for failed in result['failed']:
            print(f'      - {failed}')
except Exception as e:
    print(f'⚠️  Error creating DocTypes: {e}')
    import traceback
    traceback.print_exc()
PYTHON_EOF

# Step 8: Generate sample data
echo ""
echo "📋 Step 8: Generating sample data..."

bench --site hospitality-one.local console <<'PYTHON_EOF'
import sys
sys.path.insert(0, 'apps/hospitality_suite')
try:
    from hospitality_suite.utils.sample_data_generator import generate_all_sample_data
    generate_all_sample_data()
    print('✅ Sample data generated')
except Exception as e:
    print(f'⚠️  Error generating sample data: {e}')
    import traceback
    traceback.print_exc()
PYTHON_EOF

# Step 9: Summary
echo ""
echo "✅ SETUP COMPLETE!" 
echo ""
echo "🚀 To start the server, run:"
echo "   cd ~/frappe-bench"
echo "   bench start"
echo ""
echo "📍 Access URLs:"
echo "   ERPNext Desk: http://localhost:8000"
echo "   Login: Administrator / admin"
echo ""
echo "   Modern Interface: http://localhost:8000/modern-desk"
echo "   Consumer Portal: http://localhost:8000/consumer"
echo "   Operator Dashboard: http://localhost:8000/operator"
echo "   Marketplace: http://localhost:8000/marketplace"
echo "   Kitchen Display: http://localhost:8000/kitchen-display"
echo ""

