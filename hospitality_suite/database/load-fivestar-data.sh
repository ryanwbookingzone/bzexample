#!/bin/bash
# =====================================================
# Five Star Parks Data Loader - Linux/Mac/WSL
# =====================================================
# This script loads ALL Five Star Parks data into MariaDB
# 
# Prerequisites:
# - MariaDB installed and running
# - Database 'bookingzone' created (script will create if needed)
# - MySQL client in PATH
# =====================================================

echo ""
echo "========================================"
echo "  FIVE STAR PARKS DATA LOADER"
echo "========================================"
echo ""
echo "This will load:"
echo "  - 5 Brands (Malibu Jack's, Scene75, etc.)"
echo "  - 26 Locations across 11 states"
echo "  - 35+ Food & Beverage items"
echo "  - 11 Attractions"
echo "  - 6 Party Packages"
echo "  - 4 Game Cards"
echo "  - 5 Sample Event Bookings"
echo ""

# Check if MySQL is accessible
if ! command -v mysql &> /dev/null; then
    echo "ERROR: MySQL client not found in PATH!"
    echo ""
    echo "Please install MariaDB:"
    echo "  Ubuntu/Debian: sudo apt install mariadb-client"
    echo "  macOS:         brew install mariadb"
    echo "  RHEL/CentOS:   sudo yum install mariadb"
    echo ""
    exit 1
fi

# Prompt for database credentials
read -p "Enter database host [localhost]: " DB_HOST
DB_HOST=${DB_HOST:-localhost}

read -p "Enter database port [3306]: " DB_PORT
DB_PORT=${DB_PORT:-3306}

read -p "Enter database username [root]: " DB_USER
DB_USER=${DB_USER:-root}

read -sp "Enter database password (or press Enter for no password): " DB_PASS
echo ""
echo ""

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
SQL_FILE="$SCRIPT_DIR/fivestarparks-complete-data.sql"

if [ ! -f "$SQL_FILE" ]; then
    echo "ERROR: SQL file not found at: $SQL_FILE"
    echo ""
    echo "Please ensure 'fivestarparks-complete-data.sql' is in the same directory as this script."
    exit 1
fi

echo ""
echo "========================================"
echo "  LOADING DATA..."
echo "========================================"
echo ""

# Execute the SQL script
if [ -z "$DB_PASS" ]; then
    mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" < "$SQL_FILE"
else
    mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASS" < "$SQL_FILE"
fi

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo "  SUCCESS! DATA LOADED"
    echo "========================================"
    echo ""
    echo "Five Star Parks data has been loaded into MariaDB!"
    echo ""
    echo "Next steps:"
    echo "  1. Restart your application server"
    echo "  2. Visit the Experience Builder"
    echo "  3. Start browsing Five Star Parks inventory!"
    echo ""
else
    echo ""
    echo "========================================"
    echo "  ERROR DURING LOAD"
    echo "========================================"
    echo ""
    echo "The SQL script encountered an error."
    echo "Please check:"
    echo "  - Database credentials are correct"
    echo "  - MariaDB service is running"
    echo "  - You have permission to create/modify tables"
    echo ""
    exit 1
fi









