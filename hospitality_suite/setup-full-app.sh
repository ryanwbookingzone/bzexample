#!/bin/bash

# Full ERPNext Setup Script
# This sets up the complete Hospitality Suite application with all features

set -e

echo "🚀 Setting up FULL ERPNext Application with Hospitality Suite..."
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop first."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Create frappe-bench directory if it doesn't exist
if [ ! -d "frappe-bench" ]; then
    echo "📦 Creating Frappe Bench..."
    
    # Use Docker to create bench
    docker run --rm \
        -v "$(pwd):/workspace" \
        -w /workspace \
        frappe/frappe-bench:latest \
        bash -c "
        cd /workspace &&
        bench init frappe-bench --python python3 --no-procfile
        "
    
    echo "✅ Bench created"
else
    echo "✅ Bench already exists"
fi

cd frappe-bench

# Get ERPNext if not exists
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
    cp -r ../hospitality_suite apps/
    echo "✅ Hospitality Suite copied"
else
    echo "✅ Hospitality Suite already exists"
fi

# Create site if not exists
if [ ! -d "sites/hospitality-one.local" ]; then
    echo ""
    echo "🌐 Creating site..."
    echo "⚠️  Using default passwords: admin/admin"
    bench new-site hospitality-one.local \
        --admin-password admin \
        --db-root-password admin \
        --no-mariadb-socket
    echo "✅ Site created"
else
    echo "✅ Site already exists"
fi

# Install ERPNext
echo ""
echo "⚙️ Installing ERPNext..."
bench --site hospitality-one.local install-app erpnext || echo "⚠️  ERPNext may already be installed"

# Install Hospitality Suite
echo ""
echo "⚙️ Installing Hospitality Suite..."
bench --site hospitality-one.local install-app hospitality_suite || echo "⚠️  App may already be installed"

# Create all DocTypes
echo ""
echo "📝 Creating all DocTypes (122 total)..."
bench --site hospitality-one.local console <<EOF
exec(open('apps/hospitality_suite/hospitality_suite/utils/create_all_doctypes.py').read())
result = create_all_doctypes()
print(f"\n✅ Created {len(result.get('created', []))} DocTypes")
if result.get('failed'):
    print(f"⚠️  {len(result['failed'])} DocTypes failed")
EOF

# Generate sample data
echo ""
echo "📊 Generating sample data..."
bench --site hospitality-one.local console <<EOF
from hospitality_suite.utils.sample_data_generator import generate_all_sample_data
generate_all_sample_data()
print("✅ Sample data generated")
EOF

echo ""
echo "✅ SETUP COMPLETE!"
echo ""
echo "🚀 Start the server with:"
echo "   cd frappe-bench"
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

