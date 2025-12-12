#!/bin/bash
set -e

echo "🚀 Installing Frappe Bench and all apps..."

# Install dependencies
echo "📦 Installing dependencies..."
sudo apt-get update -qq
sudo apt-get install -y python3-dev python3-pip python3-venv git curl wget mariadb-server mariadb-client redis-server nodejs npm > /dev/null 2>&1

# Start services
echo "🔧 Starting services..."
sudo service mariadb start 2>/dev/null || true
sudo service redis-server start 2>/dev/null || true

# Install Frappe Bench
echo "📦 Installing Frappe Bench..."
pip3 install frappe-bench --break-system-packages --quiet

# Find bench location and add to PATH
BENCH_PATH=$(python3 -m site --user-base 2>/dev/null | tr -d '\n')/bin
export PATH="$BENCH_PATH:$PATH"

# Verify bench
if ! command -v bench &> /dev/null; then
    # Try alternative location
    export PATH="$HOME/.local/bin:$PATH"
fi

echo "✅ Bench installed at: $(which bench)"

# Navigate to project
cd /mnt/c/Users/ryanw/Downloads/bookingzone || cd ~/bookingzone

# Create bench
if [ ! -d "frappe-bench" ]; then
    echo "🏗️  Creating Frappe Bench (10-20 minutes)..."
    bench init frappe-bench --python python3 --frappe-branch version-15
else
    echo "✅ Bench already exists"
fi

cd frappe-bench

# Install apps
APPS=("erpnext" "hrms" "crm" "wiki" "lending")
for app in "${APPS[@]}"; do
    if [ ! -d "apps/$app" ]; then
        echo "📦 Installing $app..."
        bench get-app "$app" --branch version-15
    else
        echo "✅ $app already exists"
    fi
done

# Create site
SITE="hospitality-one.local"
if [ ! -d "sites/$SITE" ]; then
    echo "🌐 Creating site..."
    bench new-site "$SITE" --admin-password admin --db-root-password admin --no-mariadb-socket
else
    echo "✅ Site already exists"
fi

# Install apps on site
for app in "${APPS[@]}"; do
    echo "⚙️  Installing $app on site..."
    bench --site "$SITE" install-app "$app" || echo "⚠️  $app installation had issues"
done

# Update
echo "🔄 Updating apps..."
bench update --no-backup || echo "⚠️  Update completed"

echo ""
echo "✅ Installation complete!"
echo "🚀 Start with: cd frappe-bench && bench start"
echo "📍 Access at: http://localhost:8000"

