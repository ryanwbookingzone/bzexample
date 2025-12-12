#!/bin/bash
# Quick Setup Script for REAL Frappe Application

echo "🚀 Setting up REAL Hospitality Suite Application..."

# Check prerequisites
echo "📋 Checking prerequisites..."
python3 --version || { echo "❌ Python 3 not found"; exit 1; }
node --version || { echo "❌ Node.js not found"; exit 1; }
mysql --version || { echo "❌ MariaDB not found"; exit 1; }

# Install bench if not installed
if ! command -v bench &> /dev/null; then
    echo "📦 Installing Frappe Bench..."
    pip3 install frappe-bench
fi

# Create bench directory
if [ ! -d "frappe-bench" ]; then
    echo "🏗️ Creating Frappe Bench..."
    bench init frappe-bench --python python3
fi

cd frappe-bench

# Get ERPNext if not exists
if [ ! -d "apps/erpnext" ]; then
    echo "📦 Getting ERPNext..."
    bench get-app erpnext --branch version-15
fi

# Create site if not exists
if [ ! -d "sites/hospitality-one.local" ]; then
    echo "🌐 Creating site..."
    bench new-site hospitality-one.local
fi

# Install ERPNext if not installed
echo "⚙️ Installing ERPNext..."
bench --site hospitality-one.local install-app erpnext || echo "ERPNext may already be installed"

# Copy hospitality_suite app
if [ ! -d "apps/hospitality_suite" ]; then
    echo "📦 Installing Hospitality Suite..."
    cp -r ../hospitality_suite apps/
fi

# Install Hospitality Suite app
echo "⚙️ Installing Hospitality Suite..."
bench --site hospitality-one.local install-app hospitality_suite || echo "App may already be installed"

# Generate sample data
echo "📊 Generating sample data..."
bench --site hospitality-one.local console <<EOF
from hospitality_suite.utils.sample_data_generator import generate_all_sample_data
generate_all_sample_data()
exit()
EOF

echo "✅ Setup complete!"
echo ""
echo "🚀 Start the server with:"
echo "   cd frappe-bench"
echo "   bench start"
echo ""
echo "📍 Access at:"
echo "   http://localhost:8000"
echo "   Login: Administrator / [your password]"

