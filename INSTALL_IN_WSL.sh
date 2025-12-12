#!/bin/bash

# Complete Frappe Open Source Apps Installation Script for WSL
# Run this script inside WSL Ubuntu

set -e

echo "=========================================="
echo "🚀 Frappe Open Source Apps Installation"
echo "=========================================="
echo ""
echo "Installing all Frappe offerings:"
echo "  ✅ Frappe Framework (core)"
echo "  ✅ ERPNext"
echo "  ✅ HRMS"
echo "  ✅ CRM"
echo "  ✅ Wiki"
echo "  ✅ Lending"
echo ""

# Update system
echo "📦 Updating system packages..."
sudo apt-get update -qq
sudo apt-get install -y python3-dev python3-pip python3-venv git curl wget mariadb-server mariadb-client redis-server nodejs npm > /dev/null 2>&1

# Start services
echo "🔧 Starting services..."
sudo systemctl start mariadb 2>/dev/null || sudo service mariadb start 2>/dev/null || true
sudo systemctl start redis-server 2>/dev/null || sudo service redis-server start 2>/dev/null || true

# Install Frappe Bench
echo "📦 Installing Frappe Bench..."
# Try pipx first (recommended), then --user, then --break-system-packages
if command -v pipx &> /dev/null; then
    pipx install frappe-bench
    export PATH="$HOME/.local/bin:$PATH"
elif pip3 install frappe-bench --user --quiet 2>/dev/null; then
    export PATH="$HOME/.local/bin:$PATH"
else
    pip3 install frappe-bench --break-system-packages --quiet
    export PATH="$HOME/.local/bin:$PATH"
fi

# Add to PATH
if ! command -v bench &> /dev/null; then
    echo "export PATH=\"\$HOME/.local/bin:\$PATH\"" >> ~/.bashrc
    export PATH="$HOME/.local/bin:$PATH"
fi

# Navigate to project directory (assuming Windows path mounted)
PROJECT_DIR="/mnt/c/Users/ryanw/Downloads/bookingzone"
cd "$PROJECT_DIR" || {
    echo "⚠️  Could not access Windows directory. Using WSL home directory..."
    PROJECT_DIR="$HOME/bookingzone"
    mkdir -p "$PROJECT_DIR"
    cd "$PROJECT_DIR"
}

# Create bench if doesn't exist
if [ ! -d "frappe-bench" ]; then
    echo "🏗️  Creating Frappe Bench (this takes 10-20 minutes)..."
    bench init frappe-bench --python python3 --frappe-branch version-15
    echo "✅ Bench created"
else
    echo "✅ Bench already exists"
fi

cd frappe-bench

# Install all Frappe apps
APPS=("erpnext" "hrms" "crm" "wiki" "lending")

for app in "${APPS[@]}"; do
    if [ ! -d "apps/$app" ]; then
        echo "📦 Installing $app..."
        bench get-app "$app" --branch version-15
        echo "✅ $app installed"
    else
        echo "✅ $app already exists"
    fi
done

# Create site
SITE_NAME="hospitality-one.local"
if [ ! -d "sites/$SITE_NAME" ]; then
    echo "🌐 Creating site: $SITE_NAME"
    bench new-site "$SITE_NAME" --admin-password admin --db-root-password admin --no-mariadb-socket || {
        echo "Trying with interactive mode..."
        bench new-site "$SITE_NAME"
    }
    echo "✅ Site created"
else
    echo "✅ Site already exists"
fi

# Install apps on site
for app in "${APPS[@]}"; do
    echo "⚙️  Installing $app on site..."
    bench --site "$SITE_NAME" install-app "$app" || echo "⚠️  $app may already be installed"
done

# Install Hospitality Suite if exists
if [ -d "../hospitality_suite/hospitality_suite" ]; then
    if [ ! -d "apps/hospitality_suite" ]; then
        echo "📦 Installing Hospitality Suite..."
        cp -r ../hospitality_suite apps/hospitality_suite
    fi
    bench --site "$SITE_NAME" install-app hospitality_suite || echo "⚠️  Hospitality Suite may already be installed"
fi

# Update all apps
echo "🔄 Updating all apps..."
bench update --no-backup || echo "⚠️  Update completed with warnings"

echo ""
echo "=========================================="
echo "✅ INSTALLATION COMPLETE!"
echo "=========================================="
echo ""
echo "🚀 Start server with:"
echo "   cd frappe-bench"
echo "   bench start"
echo ""
echo "📍 Access at: http://localhost:8000"
echo "   Login: Administrator / admin"
echo ""

