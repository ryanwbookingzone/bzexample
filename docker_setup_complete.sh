#!/bin/bash
# Complete Frappe setup inside Docker container
# Run this with: docker exec -it frappe-server bash /tmp/docker_setup_complete.sh

set -e

cd /home/frappe

echo "📦 Step 1/7: Initializing Frappe Bench..."
if [ ! -d "frappe-bench" ]; then
    bench init frappe-bench --python python3 --frappe-branch version-15 --verbose
else
    echo "✅ Bench already exists"
fi

cd frappe-bench

echo ""
echo "📥 Step 2/7: Downloading ERPNext..."
bench get-app erpnext --branch version-15 || echo "ERPNext may already exist"

echo ""
echo "📥 Step 3/7: Downloading HRMS..."
bench get-app hrms --branch version-15 || echo "HRMS may already exist"

echo ""
echo "📥 Step 4/7: Downloading CRM..."
bench get-app crm --branch version-15 || echo "CRM may already exist"

echo ""
echo "📥 Step 5/7: Downloading Wiki..."
bench get-app wiki --branch version-15 || echo "Wiki may already exist"

echo ""
echo "📥 Step 6/7: Downloading Lending..."
bench get-app lending --branch version-15 || echo "Lending may already exist"

echo ""
echo "🌐 Step 7/7: Creating site..."
bench new-site hospitality-one.local --admin-password admin --mariadb-root-password admin --no-mariadb-socket || echo "Site may already exist"

echo ""
echo "⚙️  Installing apps on site..."
bench --site hospitality-one.local install-app erpnext || echo "ERPNext may already be installed"
bench --site hospitality-one.local install-app hrms || echo "HRMS may already be installed"
bench --site hospitality-one.local install-app crm || echo "CRM may already be installed"
bench --site hospitality-one.local install-app wiki || echo "Wiki may already be installed"
bench --site hospitality-one.local install-app lending || echo "Lending may already be installed"

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To start Frappe:"
echo "   docker exec -it frappe-server bash -c 'cd /home/frappe/frappe-bench && bench start'"
echo ""
echo "📍 Access at: http://localhost:8000"
echo "   Login: Administrator / admin"

