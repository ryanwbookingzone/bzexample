#!/bin/bash
# Setup script without sudo (for Docker Desktop WSL)

set -e

echo "=========================================="
echo "🚀 ERPNext Setup (No Sudo Required)"
echo "=========================================="
echo ""

# Get working directory
WIN_PATH=""
for path in "/mnt/host/c/Users/ryanw/Downloads/bookingzone/hospitality_suite" "/mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite" "$(pwd)"; do
    if [ -d "$path" ]; then
        WIN_PATH="$path"
        break
    fi
done

if [ -z "$WIN_PATH" ]; then
    WIN_PATH="$(pwd)"
fi

cd "$WIN_PATH"
echo "✅ Working directory: $(pwd)"
echo ""

# Check if we can install packages
if command -v apt-get &> /dev/null; then
    echo "📦 Installing dependencies..."
    
    # Try without sudo first (if root)
    if [ "$(id -u)" -eq 0 ]; then
        apt-get update -qq
        apt-get install -y python3 python3-pip python3-dev 2>&1 | tail -5 || echo "Python install attempt..."
        apt-get install -y nodejs npm 2>&1 | tail -5 || echo "Node install attempt..."
        apt-get install -y mariadb-server mariadb-client 2>&1 | tail -5 || echo "MariaDB install attempt..."
        apt-get install -y redis-server 2>&1 | tail -5 || echo "Redis install attempt..."
    else
        echo "⚠️  Need root access to install dependencies"
        echo "Please run: sudo apt-get update && sudo apt-get install -y python3 python3-pip python3-dev nodejs npm mariadb-server mariadb-client redis-server"
        exit 1
    fi
else
    echo "⚠️  apt-get not available in this environment"
    echo "Please install dependencies manually or use Docker"
    exit 1
fi

# Check dependencies
echo ""
echo "📋 Checking dependencies..."
python3 --version || { echo "❌ Python3 not installed"; exit 1; }
pip3 --version || { echo "❌ pip3 not installed"; exit 1; }
node --version || { echo "❌ Node.js not installed"; exit 1; }
mysql --version || { echo "❌ MariaDB not installed"; exit 1; }

# Install bench
echo ""
echo "📦 Installing Frappe Bench..."
pip3 install frappe-bench --quiet || pip3 install --user frappe-bench --quiet

# Create bench
echo ""
echo "📦 Creating Frappe Bench..."
cd ~
if [ ! -d frappe-bench ]; then
    bench init frappe-bench --python python3
    echo "✅ Bench created"
else
    echo "✅ Bench already exists"
fi

cd ~/frappe-bench

# Get ERPNext
if [ ! -d apps/erpnext ]; then
    echo ""
    echo "📦 Getting ERPNext..."
    bench get-app erpnext --branch version-15
    echo "✅ ERPNext downloaded"
fi

# Copy app
if [ ! -d apps/hospitality_suite ]; then
    echo ""
    echo "📦 Installing Hospitality Suite..."
    cp -r "$WIN_PATH/hospitality_suite" apps/
    echo "✅ App copied"
fi

# Create site
if [ ! -d sites/hospitality-one.local ]; then
    echo ""
    echo "🌐 Creating site..."
    bench new-site hospitality-one.local --admin-password admin --db-root-password admin --no-mariadb-socket
    echo "✅ Site created"
fi

# Install apps
echo ""
echo "⚙️ Installing ERPNext..."
bench --site hospitality-one.local install-app erpnext || echo "⚠️  May already be installed"

echo ""
echo "⚙️ Installing Hospitality Suite..."
bench --site hospitality-one.local install-app hospitality_suite || echo "⚠️  May already be installed"

# Create DocTypes
echo ""
echo "📝 Creating DocTypes..."
bench --site hospitality-one.local console <<'PYTHON_SCRIPT'
try:
    exec(open('apps/hospitality_suite/hospitality_suite/utils/create_all_doctypes.py').read())
    result = create_all_doctypes()
    print(f"\n✅ Created {len(result.get('created', []))} DocTypes")
except Exception as e:
    print(f"⚠️  DocType creation: {e}")
PYTHON_SCRIPT

# Generate sample data
echo ""
echo "📊 Generating sample data..."
bench --site hospitality-one.local console <<'PYTHON_SCRIPT'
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
echo "🚀 Start server:"
echo "   cd ~/frappe-bench"
echo "   bench start"
echo ""
echo "📍 Access: http://localhost:8000"
echo "   Login: Administrator / admin"
echo ""

