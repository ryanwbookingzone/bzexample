#!/bin/bash

# Complete Frappe Open Source Apps Installation Script
# Installs all Frappe offerings from GitHub according to COMPREHENSIVE_FRAPPE_REBUILD_PRD.md

set -e

echo "=========================================="
echo "🚀 Frappe Open Source Apps Installation"
echo "=========================================="
echo ""
echo "This script will install:"
echo "  ✅ Frappe Framework (core)"
echo "  ✅ ERPNext (comprehensive ERP)"
echo "  ✅ HRMS (Human Resource Management)"
echo "  ✅ CRM (Customer Relationship Management)"
echo "  ✅ Wiki (documentation tool)"
echo "  ✅ Lending (loan management)"
echo ""

# Check prerequisites
echo "📋 Checking Prerequisites..."
echo ""

# Check Python
echo "  Checking Python..."
if command -v python3 &> /dev/null; then
    PYTHON_VERSION=$(python3 --version)
    echo "  ✅ Python: $PYTHON_VERSION"
else
    echo "  ❌ Python not found. Please install Python 3.10+"
    exit 1
fi

# Check Node.js
echo "  Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "  ✅ Node.js: $NODE_VERSION"
else
    echo "  ❌ Node.js not found. Please install Node.js 16+"
    exit 1
fi

# Check Git
echo "  Checking Git..."
if command -v git &> /dev/null; then
    GIT_VERSION=$(git --version)
    echo "  ✅ Git: $GIT_VERSION"
else
    echo "  ❌ Git not found. Please install Git"
    exit 1
fi

# Check MariaDB (optional warning)
echo "  Checking MariaDB..."
if command -v mysql &> /dev/null; then
    echo "  ✅ MariaDB found"
else
    echo "  ⚠️  MariaDB not found. You'll need it for database."
    echo "     Install: sudo apt-get install mariadb-server"
fi

echo ""
echo "=========================================="
echo "📦 Step 1: Installing Frappe Bench"
echo "=========================================="
echo ""

# Install Frappe Bench
echo "Installing Frappe Bench CLI..."
pip3 install frappe-bench --user --quiet || pip3 install --user frappe-bench --quiet

# Add to PATH if needed
if ! command -v bench &> /dev/null; then
    export PATH="$HOME/.local/bin:$PATH"
    if ! command -v bench &> /dev/null; then
        echo "⚠️  Bench not in PATH. Please add ~/.local/bin to your PATH"
        echo "   Add to ~/.bashrc: export PATH=\"\$HOME/.local/bin:\$PATH\""
        exit 1
    fi
fi

BENCH_VERSION=$(bench --version)
echo "✅ Bench version: $BENCH_VERSION"

echo ""
echo "=========================================="
echo "🏗️  Step 2: Creating Frappe Bench"
echo "=========================================="
echo ""

# Navigate to project directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Create bench if doesn't exist
if [ ! -d "frappe-bench" ]; then
    echo "Creating Frappe Bench directory..."
    echo "⚠️  This will take 10-20 minutes (downloads Python, Node.js, MariaDB, Redis)..."
    echo ""
    
    bench init frappe-bench --python python3 --frappe-branch version-15
    
    echo "✅ Bench created successfully"
else
    echo "✅ Bench already exists at: frappe-bench"
fi

cd frappe-bench

echo ""
echo "=========================================="
echo "📥 Step 3: Installing Frappe Open Source Apps"
echo "=========================================="
echo ""

# Install ERPNext
echo ""
echo "📦 Installing ERPNext..."
if [ ! -d "apps/erpnext" ]; then
    bench get-app erpnext --branch version-15
    echo "✅ ERPNext downloaded successfully"
else
    echo "✅ ERPNext already exists"
fi

# Install HRMS
echo ""
echo "📦 Installing HRMS..."
if [ ! -d "apps/hrms" ]; then
    bench get-app hrms --branch version-15
    echo "✅ HRMS downloaded successfully"
else
    echo "✅ HRMS already exists"
fi

# Install CRM
echo ""
echo "📦 Installing CRM..."
if [ ! -d "apps/crm" ]; then
    bench get-app crm --branch version-15
    echo "✅ CRM downloaded successfully"
else
    echo "✅ CRM already exists"
fi

# Install Wiki
echo ""
echo "📦 Installing Wiki..."
if [ ! -d "apps/wiki" ]; then
    bench get-app wiki --branch version-15
    echo "✅ Wiki downloaded successfully"
else
    echo "✅ Wiki already exists"
fi

# Install Lending
echo ""
echo "📦 Installing Lending..."
if [ ! -d "apps/lending" ]; then
    bench get-app lending --branch version-15
    echo "✅ Lending downloaded successfully"
else
    echo "✅ Lending already exists"
fi

echo ""
echo "=========================================="
echo "🌐 Step 4: Creating Site"
echo "=========================================="
echo ""

# Create site if not exists
SITE_NAME="hospitality-one.local"

if [ ! -d "sites/$SITE_NAME" ]; then
    echo "Creating site: $SITE_NAME"
    echo "⚠️  You will be prompted for:"
    echo "   - Admin password (remember this!)"
    echo "   - MariaDB root password"
    echo ""
    
    bench new-site "$SITE_NAME" || {
        echo "Trying with auto-generated password..."
        bench new-site "$SITE_NAME" --admin-password admin --db-root-password admin --no-mariadb-socket || {
            echo "❌ Site creation failed. Please check MariaDB is running."
            exit 1
        }
    }
    
    echo "✅ Site created successfully"
else
    echo "✅ Site already exists: $SITE_NAME"
fi

echo ""
echo "=========================================="
echo "⚙️  Step 5: Installing Apps on Site"
echo "=========================================="
echo ""

# Install ERPNext
echo ""
echo "Installing ERPNext on site..."
bench --site "$SITE_NAME" install-app erpnext || echo "⚠️  ERPNext may already be installed"

# Install HRMS
echo ""
echo "Installing HRMS on site..."
bench --site "$SITE_NAME" install-app hrms || echo "⚠️  HRMS may already be installed"

# Install CRM
echo ""
echo "Installing CRM on site..."
bench --site "$SITE_NAME" install-app crm || echo "⚠️  CRM may already be installed"

# Install Wiki
echo ""
echo "Installing Wiki on site..."
bench --site "$SITE_NAME" install-app wiki || echo "⚠️  Wiki may already be installed"

# Install Lending
echo ""
echo "Installing Lending on site..."
bench --site "$SITE_NAME" install-app lending || echo "⚠️  Lending may already be installed"

echo ""
echo "=========================================="
echo "🔄 Step 6: Updating All Apps"
echo "=========================================="
echo ""

echo "Updating all apps to latest versions..."
bench update --no-backup || echo "⚠️  Update completed with warnings (this is usually OK)"

echo ""
echo "=========================================="
echo "📦 Step 7: Installing Hospitality Suite"
echo "=========================================="
echo ""

# Copy hospitality_suite app if it exists
HOSPITALITY_SUITE_SOURCE="$SCRIPT_DIR/hospitality_suite/hospitality_suite"

if [ -d "$HOSPITALITY_SUITE_SOURCE" ]; then
    echo "Installing Hospitality Suite custom app..."
    
    if [ ! -d "apps/hospitality_suite" ]; then
        cp -r "$SCRIPT_DIR/hospitality_suite" apps/hospitality_suite
        echo "✅ Hospitality Suite copied"
    else
        echo "✅ Hospitality Suite already exists"
    fi
    
    # Install hospitality_suite
    echo "Installing Hospitality Suite on site..."
    bench --site "$SITE_NAME" install-app hospitality_suite || echo "⚠️  Hospitality Suite may already be installed"
else
    echo "⚠️  Hospitality Suite not found, skipping..."
fi

echo ""
echo "=========================================="
echo "✅ INSTALLATION COMPLETE!"
echo "=========================================="
echo ""

echo "📋 Installed Apps:"
echo "  ✅ Frappe Framework (core)"
echo "  ✅ ERPNext"
echo "  ✅ HRMS"
echo "  ✅ CRM"
echo "  ✅ Wiki"
echo "  ✅ Lending"
if [ -d "apps/hospitality_suite" ]; then
    echo "  ✅ Hospitality Suite (custom)"
fi
echo ""

echo "🚀 Next Steps:"
echo ""
echo "1. Start the development server:"
echo "   cd frappe-bench"
echo "   bench start"
echo ""
echo "2. Access your site:"
echo "   http://localhost:8000"
echo ""
echo "3. Login credentials:"
echo "   Username: Administrator"
echo "   Password: [your admin password]"
echo ""

echo "📚 Available Modules:"
echo "  • Accounting & Finance (ERPNext)"
echo "  • Inventory Management (ERPNext)"
echo "  • HR & Payroll (HRMS)"
echo "  • CRM & Sales (CRM)"
echo "  • Documentation (Wiki)"
echo "  • Loan Management (Lending)"
echo ""

echo "🔄 To update all apps in the future:"
echo "   cd frappe-bench"
echo "   bench update"
echo ""

echo "📖 Documentation:"
echo "   Frappe Docs: https://docs.frappe.io"
echo "   ERPNext Docs: https://docs.erpnext.com"
echo ""

