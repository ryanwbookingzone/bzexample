#!/bin/bash

###############################################################################
# 🚀 LOCAL DEPLOYMENT SCRIPT
# Universal Venue Platform - Quick Start
#
# This script automates the local development deployment
# Estimated time: 5 minutes
###############################################################################

set -e  # Exit on error

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  🚀 UNIVERSAL VENUE PLATFORM - LOCAL DEPLOYMENT               ║"
echo "║  Deploying your Disney-level hospitality system...            ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

###############################################################################
# CHECK PREREQUISITES
###############################################################################

echo -e "${BLUE}📋 Step 1/6: Checking prerequisites...${NC}"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js not found. Please install Node.js 18+ from https://nodejs.org${NC}"
    exit 1
fi
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js version 18+ required. You have: $(node -v)${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Node.js $(node -v) found${NC}"

# Check Python
if ! command -v python3 &> /dev/null; then
    echo -e "${RED}❌ Python3 not found. Please install Python 3.10+ from https://python.org${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Python $(python3 --version | cut -d' ' -f2) found${NC}"

# Check if Frappe bench exists
if ! command -v bench &> /dev/null; then
    echo -e "${YELLOW}⚠️  Frappe bench not found${NC}"
    echo -e "${YELLOW}📦 Installing Frappe bench...${NC}"
    pip3 install frappe-bench
fi
echo -e "${GREEN}✅ Frappe bench ready${NC}"

###############################################################################
# SETUP BACKEND
###############################################################################

echo ""
echo -e "${BLUE}🏗️  Step 2/6: Setting up Frappe backend...${NC}"

# Ask for bench directory
read -p "Enter your Frappe bench directory path (or press Enter for ~/frappe-bench): " BENCH_DIR
BENCH_DIR=${BENCH_DIR:-~/frappe-bench}
BENCH_DIR="${BENCH_DIR/#\~/$HOME}"  # Expand ~

if [ ! -d "$BENCH_DIR" ]; then
    echo -e "${YELLOW}📦 Frappe bench not found. Creating new bench...${NC}"
    bench init "$BENCH_DIR" --frappe-branch version-14
    cd "$BENCH_DIR"
    echo -e "${GREEN}✅ Frappe bench created${NC}"
else
    echo -e "${GREEN}✅ Using existing bench: $BENCH_DIR${NC}"
    cd "$BENCH_DIR"
fi

# Ask for site name
read -p "Enter site name (or press Enter for 'bookingzone.local'): " SITE_NAME
SITE_NAME=${SITE_NAME:-bookingzone.local}

# Check if site exists
if [ -d "sites/$SITE_NAME" ]; then
    echo -e "${GREEN}✅ Site already exists: $SITE_NAME${NC}"
else
    echo -e "${YELLOW}📦 Creating new site: $SITE_NAME${NC}"
    
    # Get database password
    read -sp "Enter MariaDB root password: " DB_PASSWORD
    echo ""
    
    bench new-site "$SITE_NAME" \
        --db-name "${SITE_NAME//./_}" \
        --mariadb-root-password "$DB_PASSWORD" \
        --admin-password "admin123"
    
    echo -e "${GREEN}✅ Site created${NC}"
    echo -e "${YELLOW}📝 Admin password: admin123 (change this in production!)${NC}"
fi

###############################################################################
# INSTALL HOTEL APP
###############################################################################

echo ""
echo -e "${BLUE}🏨 Step 3/6: Installing Hotel app...${NC}"

# Check if hotel app exists
if [ -d "apps/hotel" ]; then
    echo -e "${GREEN}✅ Hotel app already installed${NC}"
else
    echo -e "${YELLOW}📦 Installing Hotel app...${NC}"
    
    # Copy hotel app from current directory
    SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
    HOTEL_APP_SOURCE="$SCRIPT_DIR/frappe-apps/hotel"
    
    if [ -d "$HOTEL_APP_SOURCE" ]; then
        cp -r "$HOTEL_APP_SOURCE" apps/
        bench --site "$SITE_NAME" install-app hotel
        echo -e "${GREEN}✅ Hotel app installed${NC}"
    else
        echo -e "${RED}❌ Hotel app not found at: $HOTEL_APP_SOURCE${NC}"
        echo -e "${YELLOW}Please ensure you're running this script from the hospitality_suite directory${NC}"
        exit 1
    fi
fi

###############################################################################
# IMPORT DEMO DATA
###############################################################################

echo ""
echo -e "${BLUE}📊 Step 4/6: Importing demo data...${NC}"

DEMO_DATA_FILE="$SCRIPT_DIR/frappe-apps/hotel/hotel/fixtures/comprehensive_venue_dummy_data.sql"

if [ -f "$DEMO_DATA_FILE" ]; then
    echo -e "${YELLOW}📥 Importing comprehensive demo data...${NC}"
    
    bench --site "$SITE_NAME" console << EOF
import frappe
import os

sql_file = "$DEMO_DATA_FILE"
print(f"Loading SQL file: {sql_file}")

with open(sql_file, 'r') as f:
    queries = f.read().split(';')
    count = 0
    for query in queries:
        if query.strip():
            try:
                frappe.db.sql(query)
                count += 1
            except Exception as e:
                print(f"Warning: {e}")

frappe.db.commit()
print(f"✅ Imported {count} SQL statements")
exit()
EOF
    
    echo -e "${GREEN}✅ Demo data imported${NC}"
else
    echo -e "${YELLOW}⚠️  Demo data file not found. Skipping...${NC}"
fi

###############################################################################
# CREATE VENUE CONFIGURATION
###############################################################################

echo ""
echo -e "${BLUE}⚙️  Step 5/6: Creating venue configuration...${NC}"

bench --site "$SITE_NAME" console << 'EOF'
import frappe

# Check if config already exists
existing = frappe.db.exists('Venue Configuration', {'venue_type': 'Hotel'})

if existing:
    print("✅ Venue configuration already exists")
else:
    config = frappe.get_doc({
        "doctype": "Venue Configuration",
        "venue_type": "Hotel",
        "unit_label": "Room",
        "unit_label_plural": "Rooms",
        "guest_label": "Guest",
        "reservation_label": "Reservation",
        "check_in_label": "Check-In",
        "check_out_label": "Check-Out",
        "folio_label": "Guest Folio",
        "enable_housekeeping": 1,
        "housekeeping_label": "Housekeeping"
    })
    config.insert()
    frappe.db.commit()
    print(f"✅ Venue configuration created: {config.name}")

exit()
EOF

###############################################################################
# SETUP FRONTEND
###############################################################################

echo ""
echo -e "${BLUE}🎨 Step 6/6: Setting up frontend...${NC}"

FRONTEND_DIR="$SCRIPT_DIR/erp-frontend"
cd "$FRONTEND_DIR"

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing frontend dependencies...${NC}"
    npm install
    echo -e "${GREEN}✅ Dependencies installed${NC}"
else
    echo -e "${GREEN}✅ Dependencies already installed${NC}"
fi

# Create .env.local
echo -e "${YELLOW}📝 Creating environment configuration...${NC}"

cat > .env.local << EOF
# Frappe Backend
NEXT_PUBLIC_FRAPPE_URL=http://localhost:8000
NEXT_PUBLIC_FRAPPE_SITE=$SITE_NAME

# Site Configuration
NEXT_PUBLIC_SITE_NAME=Universal Venue Platform
NEXT_PUBLIC_VENUE_TYPE=Hotel

# Features
NEXT_PUBLIC_ENABLE_PAYMENTS=true
NEXT_PUBLIC_ENABLE_HOUSEKEEPING=true
NEXT_PUBLIC_ENABLE_GAMECARD=true
EOF

echo -e "${GREEN}✅ Environment configured${NC}"

###############################################################################
# GENERATE API KEYS
###############################################################################

echo ""
echo -e "${BLUE}🔑 Generating API keys...${NC}"

cd "$BENCH_DIR"

API_KEYS=$(bench --site "$SITE_NAME" console << 'EOF'
import frappe

user = frappe.get_doc('User', 'Administrator')
api_secret = frappe.generate_hash(length=15)
user.api_key = frappe.generate_hash(length=15)
user.api_secret = api_secret
user.save()

print(f"FRAPPE_API_KEY={user.api_key}")
print(f"FRAPPE_API_SECRET={api_secret}")

frappe.db.commit()
exit()
EOF
)

# Append API keys to .env.local
cd "$FRONTEND_DIR"
echo "" >> .env.local
echo "# API Authentication (Generated)" >> .env.local
echo "$API_KEYS" >> .env.local

echo -e "${GREEN}✅ API keys generated and saved${NC}"

###############################################################################
# DEPLOYMENT COMPLETE
###############################################################################

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  🎉 DEPLOYMENT COMPLETE!                                       ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo -e "${GREEN}✅ Backend ready at: ${BLUE}http://localhost:8000${NC}"
echo -e "${GREEN}✅ Frontend ready at: ${BLUE}http://localhost:3000${NC}"
echo ""
echo -e "${YELLOW}📝 Login Credentials:${NC}"
echo -e "   Username: ${BLUE}Administrator${NC}"
echo -e "   Password: ${BLUE}admin123${NC} ${RED}(CHANGE THIS IN PRODUCTION!)${NC}"
echo ""
echo -e "${YELLOW}🚀 To start the servers:${NC}"
echo ""
echo -e "${BLUE}Terminal 1 - Backend:${NC}"
echo -e "   cd $BENCH_DIR"
echo -e "   bench start"
echo ""
echo -e "${BLUE}Terminal 2 - Frontend:${NC}"
echo -e "   cd $FRONTEND_DIR"
echo -e "   npm run dev"
echo ""
echo -e "${YELLOW}🧪 Test URLs:${NC}"
echo -e "   ✅ Check-In: ${BLUE}http://localhost:3000/frontdesk/checkin${NC}"
echo -e "   ✅ Room Grid: ${BLUE}http://localhost:3000/frontdesk/rooms${NC}"
echo -e "   ✅ Folios: ${BLUE}http://localhost:3000/frontdesk/folios${NC}"
echo -e "   ✅ POS: ${BLUE}http://localhost:3000/pos${NC}"
echo -e "   ✅ Housekeeping: ${BLUE}http://localhost:3000/housekeeping${NC}"
echo ""
echo -e "${GREEN}💡 Try charging to Room 301 (John Smith) from the POS!${NC}"
echo ""
echo -e "${YELLOW}📚 Documentation: ${BLUE}$SCRIPT_DIR/DEPLOYMENT_GUIDE.md${NC}"
echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  🏆 NOW GO BUILD YOUR EMPIRE!                                  ║"
echo "╚════════════════════════════════════════════════════════════════╝"

