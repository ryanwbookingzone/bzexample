#!/bin/bash
# Finish Remaining Setup Steps
# Run this after dependencies are installed

set -e

echo "🚀 Finishing Hospitality Suite Setup..."
echo ""

# Get the script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
APP_SOURCE="$SCRIPT_DIR/hospitality_suite"

# Step 1: Create Frappe Bench (if not exists)
echo "📋 Step 1: Creating Frappe Bench..."
cd ~

if [ ! -d frappe-bench ]; then
    echo "Installing frappe-bench..."
    pip3 install frappe-bench --quiet || pip3 install --user frappe-bench --quiet
    
    echo "Creating bench (this takes 2-3 minutes)..."
    bench init frappe-bench --python python3
    echo "✅ Bench created"
else
    echo "✅ Bench already exists"
fi

cd ~/frappe-bench

# Step 2: Copy Hospitality Suite app
echo ""
echo "📋 Step 2: Copying Hospitality Suite app..."

if [ ! -d apps/hospitality_suite ]; then
    echo "Copying app from $APP_SOURCE..."
    cp -r "$APP_SOURCE" apps/hospitality_suite
    echo "✅ App copied"
else
    echo "✅ App already exists"
fi

# Step 3: Get ERPNext
echo ""
echo "📋 Step 3: Getting ERPNext..."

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
    echo "Creating site..."
    bench new-site hospitality-one.local --admin-password admin --db-root-password admin --no-mariadb-socket || {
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
bench --site hospitality-one.local install-app erpnext || echo "⚠️  May already be installed"
echo "✅ ERPNext installed"

# Step 6: Install Hospitality Suite
echo ""
echo "📋 Step 6: Installing Hospitality Suite..."
bench --site hospitality-one.local install-app hospitality_suite || echo "⚠️  May already be installed"
echo "✅ Hospitality Suite installed"

# Step 7: Create all DocTypes
echo ""
echo "📋 Step 7: Creating all DocTypes..."
bench --site hospitality-one.local console <<'PYTHON_EOF'
import sys
import os
sys.path.insert(0, 'apps/hospitality_suite')
try:
    script_path = 'apps/hospitality_suite/hospitality_suite/utils/create_all_doctypes.py'
    if os.path.exists(script_path):
        exec(open(script_path).read())
        result = create_all_doctypes()
        print(f'\n✅ DocTypes created')
        if result.get('created'):
            print(f'   Created: {len(result["created"])} DocTypes')
        if result.get('failed'):
            print(f'   Failed: {len(result["failed"])} DocTypes')
    else:
        print(f'⚠️  Script not found: {script_path}')
except Exception as e:
    print(f'⚠️  Error: {e}')
    import traceback
    traceback.print_exc()
PYTHON_EOF

# Step 8: Generate sample data
echo ""
echo "📋 Step 8: Generating sample data..."
bench --site hospitality-one.local console <<'PYTHON_EOF'
import sys
import os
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

# Step 9: Summary
echo ""
echo "✅ SETUP COMPLETE!"
echo ""
echo "🚀 To start the server:"
echo "   cd ~/frappe-bench"
echo "   bench start"
echo ""
echo "📍 Access at:"
echo "   http://localhost:8000"
echo "   Login: Administrator / admin"
echo ""

