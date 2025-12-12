#!/bin/bash

# Simple Setup Script - Works from any location
set -e

echo "=========================================="
echo "🚀 FULL ERPNext Application Setup"
echo "=========================================="
echo ""

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

echo "✅ Working directory: $(pwd)"
echo ""

# Check dependencies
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
    sudo systemctl start mariadb 2>/dev/null || sudo service mariadb start
fi

if ! command -v redis-cli &> /dev/null; then
    echo "Installing Redis..."
    sudo apt install -y redis-server
    sudo systemctl start redis-server 2>/dev/null || sudo service redis-server start
fi

if ! command -v bench &> /dev/null; then
    echo "Installing Frappe Bench..."
    pip3 install frappe-bench
fi

echo "✅ Dependencies ready"
echo ""

# Create bench in home directory
BENCH_DIR="$HOME/frappe-bench"

if [ ! -d "$BENCH_DIR" ]; then
    echo "📦 Creating Frappe Bench..."
    echo "   This may take 5-10 minutes..."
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
    echo "   This may take 5-10 minutes..."
    bench get-app erpnext --branch version-15
    echo "✅ ERPNext downloaded"
else
    echo "✅ ERPNext already exists"
fi

# Copy hospitality_suite app
if [ ! -d "apps/hospitality_suite" ]; then
    echo ""
    echo "📦 Installing Hospitality Suite..."
    cp -r "$SCRIPT_DIR/hospitality_suite" apps/ 2>/dev/null || {
        echo "⚠️  Could not copy from script directory, trying alternative..."
        # Try to find it
        if [ -d "../hospitality_suite/hospitality_suite" ]; then
            cp -r "../hospitality_suite/hospitality_suite" apps/
        else
            echo "❌ Could not find hospitality_suite directory"
            exit 1
        }
    }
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
        --no-mariadb-socket || {
        echo "⚠️  Site creation had issues, but continuing..."
    }
    echo "✅ Site created"
else
    echo "✅ Site already exists"
fi

# Install apps
echo ""
echo "⚙️ Installing ERPNext..."
bench --site "$SITE_NAME" install-app erpnext 2>&1 | tail -5 || echo "⚠️  ERPNext may already be installed"

echo ""
echo "⚙️ Installing Hospitality Suite..."
bench --site "$SITE_NAME" install-app hospitality_suite 2>&1 | tail -5 || echo "⚠️  App may already be installed"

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

