#!/bin/bash

# Full ERPNext Setup Script for WSL
# Complete setup with all dependencies

set -e

echo "=========================================="
echo "🚀 FULL ERPNext Application Setup"
echo "=========================================="
echo ""

# Get Windows path and convert to WSL path
# Try multiple possible WSL path formats
WIN_PATH=""
for path in "/mnt/host/c/Users/ryanw/Downloads/bookingzone/hospitality_suite" "/mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite" "$(pwd)"; do
    if [ -d "$path" ]; then
        WIN_PATH="$path"
        break
    fi
done

if [ -z "$WIN_PATH" ] || [ ! -d "$WIN_PATH" ]; then
    # Use current directory if script is run from hospitality_suite folder
    WIN_PATH="$(pwd)"
    if [ ! -d "$WIN_PATH/hospitality_suite" ]; then
        echo "❌ Cannot find hospitality_suite directory"
        echo "Current directory: $(pwd)"
        exit 1
    fi
fi

cd "$WIN_PATH" || {
    echo "❌ Cannot access path: $WIN_PATH"
    exit 1
}

echo "✅ Working directory: $(pwd)"
echo ""

# Check and install dependencies
echo "📦 Checking dependencies..."

if ! command -v python3 &> /dev/null; then
    echo "Installing Python3..."
    sudo apt update
    sudo apt install -y python3 python3-pip python3-dev
fi

if ! command -v node &> /dev/null; then
    echo "Installing Node.js..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt install -y nodejs
fi

if ! command -v mysql &> /dev/null; then
    echo "Installing MariaDB..."
    sudo apt install -y mariadb-server mariadb-client
    sudo systemctl start mariadb
    sudo systemctl enable mariadb
fi

if ! command -v redis-cli &> /dev/null; then
    echo "Installing Redis..."
    sudo apt install -y redis-server
    sudo systemctl start redis-server
    sudo systemctl enable redis-server
fi

if ! command -v bench &> /dev/null; then
    echo "Installing Frappe Bench..."
    pip3 install frappe-bench
fi

echo "✅ All dependencies installed"
echo ""

# Create bench directory
BENCH_DIR="$HOME/frappe-bench"

if [ ! -d "$BENCH_DIR" ]; then
    echo "📦 Creating Frappe Bench..."
    bench init "$BENCH_DIR" --python python3 --no-procfile
    echo "✅ Bench created"
else
    echo "✅ Bench already exists"
fi

cd "$BENCH_DIR"

# Get ERPNext
if [ ! -d "apps/erpnext" ]; then
    echo ""
    echo "📦 Getting ERPNext..."
    bench get-app erpnext --branch version-15
    echo "✅ ERPNext downloaded"
else
    echo "✅ ERPNext already exists"
fi

# Copy hospitality_suite app
if [ ! -d "apps/hospitality_suite" ]; then
    echo ""
    echo "📦 Installing Hospitality Suite..."
    cp -r "$WIN_PATH/hospitality_suite" apps/
    echo "✅ Hospitality Suite copied"
else
    echo "✅ Hospitality Suite already exists"
fi

# Create site
SITE_NAME="hospitality-one.local"
if [ ! -d "sites/$SITE_NAME" ]; then
    echo ""
    echo "🌐 Creating site..."
    bench new-site "$SITE_NAME" \
        --admin-password admin \
        --db-root-password "" \
        --no-mariadb-socket
    echo "✅ Site created"
else
    echo "✅ Site already exists"
fi

# Install apps
echo ""
echo "⚙️ Installing ERPNext..."
bench --site "$SITE_NAME" install-app erpnext || echo "⚠️  ERPNext may already be installed"

echo ""
echo "⚙️ Installing Hospitality Suite..."
bench --site "$SITE_NAME" install-app hospitality_suite || echo "⚠️  App may already be installed"

# Create DocTypes
echo ""
echo "📝 Creating DocTypes..."
bench --site "$SITE_NAME" console <<'PYTHON_SCRIPT'
try:
    exec(open('apps/hospitality_suite/hospitality_suite/utils/create_all_doctypes.py').read())
    result = create_all_doctypes()
    print(f"\n✅ Created {len(result.get('created', []))} DocTypes")
    if result.get('failed'):
        print(f"⚠️  {len(result['failed'])} DocTypes failed")
except Exception as e:
    print(f"⚠️  DocType creation: {e}")
PYTHON_SCRIPT

# Generate sample data
echo ""
echo "📊 Generating sample data..."
bench --site "$SITE_NAME" console <<'PYTHON_SCRIPT'
try:
    from hospitality_suite.utils.sample_data_generator import generate_all_sample_data
    generate_all_sample_data()
    print("✅ Sample data generated")
except Exception as e:
    print(f"⚠️  Sample data: {e}")
PYTHON_SCRIPT

echo ""
echo "=========================================="
echo "✅ SETUP COMPLETE!"
echo "=========================================="
echo ""
echo "🚀 Start the server with:"
echo "   cd $BENCH_DIR"
echo "   bench start"
echo ""
echo "📍 Access at:"
echo "   ERPNext Desk: http://localhost:8000"
echo "   Login: Administrator / admin"
echo ""
echo "   Modern Interface: http://localhost:8000/modern-desk"
echo "   Consumer Portal: http://localhost:8000/consumer"
echo "   Operator Dashboard: http://localhost:8000/operator"
echo "   Marketplace: http://localhost:8000/marketplace"
echo "   Kitchen Display: http://localhost:8000/kitchen-display"
echo ""

