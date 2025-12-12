#!/bin/sh

# Direct Setup - Runs from WSL home directory
# Copies files and sets up everything

set -e

echo "=========================================="
echo "🚀 FULL ERPNext Application Setup"
echo "=========================================="
echo ""

# Install dependencies first
echo "📦 Installing dependencies..."

sudo apt update
sudo apt install -y python3 python3-pip python3-dev git curl wget mariadb-server mariadb-client redis-server nodejs npm 2>&1 | grep -E "(Setting up|Unpacking|done)" || true

# Start services
sudo systemctl start mariadb 2>/dev/null || sudo service mariadb start 2>/dev/null || true
sudo systemctl start redis-server 2>/dev/null || sudo service redis-server start 2>/dev/null || true

# Install Frappe Bench
if ! command -v bench > /dev/null 2>&1; then
    echo "Installing Frappe Bench..."
    pip3 install frappe-bench
fi

echo "✅ Dependencies installed"
echo ""

# Create bench
BENCH_DIR="$HOME/frappe-bench"

if [ ! -d "$BENCH_DIR" ]; then
    echo "📦 Creating Frappe Bench..."
    echo "   This will take 5-10 minutes..."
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
    echo "   This will take 5-10 minutes..."
    bench get-app erpnext --branch version-15
    echo "✅ ERPNext downloaded"
else
    echo "✅ ERPNext already exists"
fi

echo ""
echo "=========================================="
echo "✅ INITIAL SETUP COMPLETE!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Copy hospitality_suite app to: $BENCH_DIR/apps/"
echo "2. Create site: bench new-site hospitality-one.local --admin-password admin"
echo "3. Install apps: bench --site hospitality-one.local install-app erpnext hospitality_suite"
echo "4. Start server: bench start"
echo ""
echo "📍 Access at: http://localhost:8000"
echo ""

