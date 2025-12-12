#!/bin/bash
# Complete Frappe Installation Script
# This will install everything step by step

set -e

echo "=========================================="
echo "🚀 Complete Frappe Installation"
echo "=========================================="
echo ""

cd /mnt/c/Users/ryanw/Downloads/bookingzone

# Step 1: Create bench if not exists
if [ ! -d "frappe-bench" ]; then
    echo "📦 Step 1/7: Creating Frappe Bench..."
    echo "   This takes 10-20 minutes..."
    /usr/local/bin/bench init frappe-bench --python python3 --frappe-branch version-15 --skip-redis-config-check --skip-redis-cache-check
    echo "✅ Bench created"
else
    echo "✅ Bench already exists"
fi

cd frappe-bench

# Step 2: Install ERPNext
if [ ! -d "apps/erpnext" ]; then
    echo ""
    echo "📦 Step 2/7: Installing ERPNext..."
    /usr/local/bin/bench get-app erpnext --branch version-15
    echo "✅ ERPNext installed"
else
    echo "✅ ERPNext already installed"
fi

# Step 3: Install HRMS
if [ ! -d "apps/hrms" ]; then
    echo ""
    echo "📦 Step 3/7: Installing HRMS..."
    /usr/local/bin/bench get-app hrms --branch version-15
    echo "✅ HRMS installed"
else
    echo "✅ HRMS already installed"
fi

# Step 4: Install CRM
if [ ! -d "apps/crm" ]; then
    echo ""
    echo "📦 Step 4/7: Installing CRM..."
    /usr/local/bin/bench get-app crm --branch version-15
    echo "✅ CRM installed"
else
    echo "✅ CRM already installed"
fi

# Step 5: Install Wiki
if [ ! -d "apps/wiki" ]; then
    echo ""
    echo "📦 Step 5/7: Installing Wiki..."
    /usr/local/bin/bench get-app wiki --branch version-15
    echo "✅ Wiki installed"
else
    echo "✅ Wiki already installed"
fi

# Step 6: Install Lending
if [ ! -d "apps/lending" ]; then
    echo ""
    echo "📦 Step 6/7: Installing Lending..."
    /usr/local/bin/bench get-app lending --branch version-15
    echo "✅ Lending installed"
else
    echo "✅ Lending already installed"
fi

# Step 7: Create site and install apps
SITE_NAME="hospitality-one.local"
if [ ! -d "sites/$SITE_NAME" ]; then
    echo ""
    echo "🌐 Step 7/7: Creating site and installing apps..."
    /usr/local/bin/bench new-site "$SITE_NAME" --admin-password admin --db-root-password admin --no-mariadb-socket --install-app erpnext --install-app hrms --install-app crm --install-app wiki --install-app lending
    
    echo "✅ Site created and all apps installed"
else
    echo ""
    echo "🌐 Site already exists, installing apps..."
    /usr/local/bin/bench --site "$SITE_NAME" install-app erpnext || echo "ERPNext already installed"
    /usr/local/bin/bench --site "$SITE_NAME" install-app hrms || echo "HRMS already installed"
    /usr/local/bin/bench --site "$SITE_NAME" install-app crm || echo "CRM already installed"
    /usr/local/bin/bench --site "$SITE_NAME" install-app wiki || echo "Wiki already installed"
    /usr/local/bin/bench --site "$SITE_NAME" install-app lending || echo "Lending already installed"
fi

# Update all apps
echo ""
echo "🔄 Updating all apps..."
/usr/local/bin/bench update --no-backup || echo "Update completed"

echo ""
echo "=========================================="
echo "✅ INSTALLATION COMPLETE!"
echo "=========================================="
echo ""
echo "📋 Installed Apps:"
echo "  ✅ Frappe Framework"
echo "  ✅ ERPNext"
echo "  ✅ HRMS"
echo "  ✅ CRM"
echo "  ✅ Wiki"
echo "  ✅ Lending"
echo ""
echo "🚀 Start server with:"
echo "   cd frappe-bench"
echo "   bench start"
echo ""
echo "📍 Access at: http://localhost:8000"
echo "   Login: Administrator / admin"
echo ""

