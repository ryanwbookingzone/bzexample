#!/bin/bash

# ========================================
# BOOKINGZONE HOSPITALITY SUITE
# FULL AUTOMATED DEPLOYMENT SCRIPT
# ========================================

set -e  # Exit on any error

echo "========================================="
echo "🚀 BOOKINGZONE DEPLOYMENT STARTING"
echo "========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print status
print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# ========================================
# STEP 1: VERIFY SYSTEM REQUIREMENTS
# ========================================
echo "STEP 1: Checking system requirements..."

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    print_status "Node.js installed: $NODE_VERSION"
else
    print_error "Node.js not found! Installing..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    print_status "npm installed: $NPM_VERSION"
else
    print_error "npm not found!"
    exit 1
fi

# Check MySQL/MariaDB
if command -v mysql &> /dev/null; then
    MYSQL_VERSION=$(mysql --version)
    print_status "MySQL/MariaDB found: $MYSQL_VERSION"
else
    print_warning "MySQL/MariaDB not found. Installing MariaDB..."
    sudo apt-get update
    sudo apt-get install -y mariadb-server mariadb-client
    sudo systemctl start mariadb
    sudo systemctl enable mariadb
    print_status "MariaDB installed and started"
fi

echo ""

# ========================================
# STEP 2: INSTALL DEPENDENCIES
# ========================================
echo "STEP 2: Installing Node.js dependencies..."

if [ ! -d "node_modules" ]; then
    print_status "Installing packages..."
    npm install
else
    print_status "Dependencies already installed"
fi

echo ""

# ========================================
# STEP 3: DATABASE SETUP
# ========================================
echo "STEP 3: Setting up database..."

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    print_warning ".env.local not found. Creating from template..."
    cp ENV_TEMPLATE.txt .env.local
    print_status "Created .env.local - PLEASE UPDATE WITH YOUR CREDENTIALS!"
fi

# Prompt for database credentials
echo ""
echo "Enter database credentials (or press Enter for defaults):"
read -p "Database Host [localhost]: " DB_HOST
DB_HOST=${DB_HOST:-localhost}

read -p "Database Port [3306]: " DB_PORT
DB_PORT=${DB_PORT:-3306}

read -p "Database Name [bookingzone]: " DB_NAME
DB_NAME=${DB_NAME:-bookingzone}

read -p "Database User [root]: " DB_USER
DB_USER=${DB_USER:-root}

read -sp "Database Password: " DB_PASSWORD
echo ""

# Test database connection
print_status "Testing database connection..."
if mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p"$DB_PASSWORD" -e "SELECT 1;" &> /dev/null; then
    print_status "Database connection successful!"
else
    print_error "Database connection failed! Please check credentials."
    exit 1
fi

# Create database if it doesn't exist
print_status "Creating database '$DB_NAME' if it doesn't exist..."
mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p"$DB_PASSWORD" -e "CREATE DATABASE IF NOT EXISTS \`$DB_NAME\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Run schema creation
print_status "Running database schema..."
mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < database/guest-folio-schema.sql

print_status "Database setup complete!"

# Update .env.local with database credentials
if ! grep -q "DATABASE_URL" .env.local; then
    echo "" >> .env.local
    echo "# Database Configuration (Auto-generated)" >> .env.local
    echo "DATABASE_URL=mysql://$DB_USER:$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" >> .env.local
    print_status "Database URL added to .env.local"
fi

echo ""

# ========================================
# STEP 4: VERIFY ENVIRONMENT
# ========================================
echo "STEP 4: Verifying environment configuration..."

REQUIRED_VARS=("NEXTAUTH_SECRET" "NEXT_PUBLIC_APP_NAME")
MISSING_VARS=()

for VAR in "${REQUIRED_VARS[@]}"; do
    if ! grep -q "^$VAR=" .env.local 2>/dev/null; then
        MISSING_VARS+=("$VAR")
    fi
done

if [ ${#MISSING_VARS[@]} -gt 0 ]; then
    print_warning "Missing environment variables: ${MISSING_VARS[*]}"
    
    # Generate NEXTAUTH_SECRET if missing
    if [[ " ${MISSING_VARS[@]} " =~ " NEXTAUTH_SECRET " ]]; then
        NEXTAUTH_SECRET=$(openssl rand -base64 32 2>/dev/null || head -c 32 /dev/urandom | base64)
        echo "NEXTAUTH_SECRET=$NEXTAUTH_SECRET" >> .env.local
        print_status "Generated NEXTAUTH_SECRET"
    fi
fi

print_status "Environment configuration verified"

echo ""

# ========================================
# STEP 5: BUILD APPLICATION
# ========================================
echo "STEP 5: Building Next.js application..."

print_status "Running production build..."
npm run build

if [ $? -eq 0 ]; then
    print_status "Build completed successfully!"
else
    print_error "Build failed! Check errors above."
    exit 1
fi

echo ""

# ========================================
# STEP 6: START SERVICES
# ========================================
echo "STEP 6: Starting services..."

# Kill any existing Next.js processes on port 3000
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    print_warning "Port 3000 is in use. Killing existing process..."
    kill -9 $(lsof -t -i:3000) 2>/dev/null || true
    sleep 2
fi

# Start Next.js in production mode
print_status "Starting Next.js server on http://localhost:3000..."
nohup npm start > logs/server.log 2>&1 &
SERVER_PID=$!

# Wait for server to start
echo "Waiting for server to start..."
for i in {1..30}; do
    if curl -s http://localhost:3000 > /dev/null 2>&1; then
        break
    fi
    sleep 1
    echo -n "."
done
echo ""

if curl -s http://localhost:3000 > /dev/null 2>&1; then
    print_status "Server started successfully! PID: $SERVER_PID"
else
    print_error "Server failed to start. Check logs/server.log"
    exit 1
fi

echo ""

# ========================================
# STEP 7: VERIFY DEPLOYMENT
# ========================================
echo "STEP 7: Verifying deployment..."

# Test key endpoints
ENDPOINTS=(
    "/"
    "/bookings"
    "/products/addons"
)

for ENDPOINT in "${ENDPOINTS[@]}"; do
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000$ENDPOINT)
    if [ "$HTTP_CODE" == "200" ] || [ "$HTTP_CODE" == "302" ]; then
        print_status "Endpoint $ENDPOINT: OK ($HTTP_CODE)"
    else
        print_warning "Endpoint $ENDPOINT: $HTTP_CODE"
    fi
done

echo ""

# ========================================
# DEPLOYMENT COMPLETE
# ========================================
echo "========================================="
echo "✅ DEPLOYMENT COMPLETE!"
echo "========================================="
echo ""
echo "🌐 Application URL: http://localhost:3000"
echo "📊 Admin Panel: http://localhost:3000/bookings"
echo "🛒 Products: http://localhost:3000/products/addons"
echo ""
echo "📝 Server PID: $SERVER_PID"
echo "📋 Server logs: logs/server.log"
echo ""
echo "⚙️  Environment file: .env.local"
echo "🗄️  Database: $DB_NAME on $DB_HOST"
echo ""
echo "========================================="
echo "🎯 NEXT STEPS:"
echo "========================================="
echo "1. Open http://localhost:3000 in your browser"
echo "2. Review .env.local and update API keys if needed"
echo "3. Configure Frappe backend connection"
echo "4. Set up payment gateway credentials"
echo "5. Test all features"
echo ""
echo "To stop the server:"
echo "  kill $SERVER_PID"
echo ""
echo "To view logs:"
echo "  tail -f logs/server.log"
echo ""
echo "To restart:"
echo "  npm start"
echo ""
echo "========================================="
echo "🎉 HAPPY BOOKING!"
echo "========================================="


