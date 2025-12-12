@echo off
REM =====================================================
REM Start MariaDB Server - Run as Administrator
REM =====================================================

echo.
echo ========================================
echo   MariaDB Service Setup
echo ========================================
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% NEQ 0 (
    echo ERROR: This script must be run as Administrator!
    echo.
    echo Right-click this file and select "Run as administrator"
    echo.
    pause
    exit /b 1
)

echo Step 1: Installing MariaDB as Windows service...
cd "C:\Program Files\MariaDB 12.0\bin"
mysqld.exe --install MariaDB
if %errorLevel% EQU 0 (
    echo SUCCESS: MariaDB service installed!
) else (
    echo WARNING: Service may already be installed or install failed
)

echo.
echo Step 2: Starting MariaDB service...
net start MariaDB
if %errorLevel% EQU 0 (
    echo SUCCESS: MariaDB is now running!
) else (
    echo ERROR: Failed to start MariaDB service
    echo.
    echo Troubleshooting:
    echo 1. Check if data directory exists: C:\Program Files\MariaDB 12.0\data
    echo 2. Check if another MySQL instance is running on port 3306
    echo 3. Check Windows Event Viewer for errors
    pause
    exit /b 1
)

echo.
echo Step 3: Testing connection...
mysql.exe -u root -e "SELECT 'Connection successful!' as Status;"
if %errorLevel% EQU 0 (
    echo SUCCESS: MariaDB connection works!
) else (
    echo WARNING: Connection test failed (you may need to set a password)
)

echo.
echo Step 4: Checking for bookingzone database...
mysql.exe -u root -e "SHOW DATABASES LIKE 'bookingzone';" 2>nul
if %errorLevel% EQU 0 (
    echo Checking database content...
    mysql.exe -u root bookingzone -e "SELECT COUNT(*) as party_packages FROM inventory_items WHERE category='event';" 2>nul
    if %errorLevel% EQU 0 (
        echo SUCCESS: Five Star Parks data is loaded!
    ) else (
        echo WARNING: Database exists but may be empty
        echo Run: LOAD_FIVESTAR_DATA.bat to load data
    )
) else (
    echo INFO: Database 'bookingzone' not found
    echo Run: LOAD_FIVESTAR_DATA.bat to create and load data
)

echo.
echo ========================================
echo   MariaDB Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. If database not loaded: Run LOAD_FIVESTAR_DATA.bat
echo 2. Create .env.local file with MariaDB credentials
echo 3. Restart your dev server (npm run dev)
echo.
pause








