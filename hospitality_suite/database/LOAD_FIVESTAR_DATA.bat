@echo off
REM =====================================================
REM Five Star Parks Data Loader - Windows
REM =====================================================
REM This script loads ALL Five Star Parks data into MariaDB
REM 
REM Prerequisites:
REM - MariaDB installed and running
REM - Database 'bookingzone' created (script will create if needed)
REM - MySQL client in PATH
REM =====================================================

echo.
echo ========================================
echo   FIVE STAR PARKS DATA LOADER
echo ========================================
echo.
echo This will load:
echo   - 5 Brands (Malibu Jack's, Scene75, etc.)
echo   - 26 Locations across 11 states
echo   - 35+ Food & Beverage items
echo   - 11 Attractions
echo   - 6 Party Packages  
echo   - 4 Game Cards
echo   - 5 Sample Event Bookings
echo.

REM Check if MySQL is accessible
where mysql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: MySQL client not found in PATH!
    echo.
    echo Please install MariaDB or add it to your PATH.
    echo Common locations:
    echo   - C:\Program Files\MariaDB 10.x\bin
    echo   - C:\xampp\mysql\bin
    echo   - C:\wamp64\bin\mysql\mysql8.x.x\bin
    echo.
    pause
    exit /b 1
)

REM Prompt for database credentials
set /p DB_HOST="Enter database host [localhost]: " || set DB_HOST=localhost
set /p DB_PORT="Enter database port [3306]: " || set DB_PORT=3306
set /p DB_USER="Enter database username [root]: " || set DB_USER=root

REM Prompt for password (securely)
echo.
echo Enter database password (or press Enter for no password):
set "PSWD="
set "key="
:input_loop
set /p "key=" <nul
if "%key%"=="" goto password_done
set "PSWD=%PSWD%%key%"
set "key="
goto input_loop

:password_done
echo.
echo.

REM Set the SQL file path
set SQL_FILE="%~dp0fivestarparks-complete-data.sql"

if not exist %SQL_FILE% (
    echo ERROR: SQL file not found at: %SQL_FILE%
    echo.
    echo Please ensure 'fivestarparks-complete-data.sql' is in the same directory as this script.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   LOADING DATA...
echo ========================================
echo.

REM Execute the SQL script
if "%PSWD%"=="" (
    mysql -h %DB_HOST% -P %DB_PORT% -u %DB_USER% < %SQL_FILE%
) else (
    mysql -h %DB_HOST% -P %DB_PORT% -u %DB_USER% -p%PSWD% < %SQL_FILE%
)

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   SUCCESS! DATA LOADED
    echo ========================================
    echo.
    echo Five Star Parks data has been loaded into MariaDB!
    echo.
    echo Next steps:
    echo   1. Restart your application server
    echo   2. Visit the Experience Builder
    echo   3. Start browsing Five Star Parks inventory!
    echo.
) else (
    echo.
    echo ========================================
    echo   ERROR DURING LOAD
    echo ========================================
    echo.
    echo The SQL script encountered an error.
    echo Please check:
    echo   - Database credentials are correct
    echo   - MariaDB service is running
    echo   - You have permission to create/modify tables
    echo.
)

pause









