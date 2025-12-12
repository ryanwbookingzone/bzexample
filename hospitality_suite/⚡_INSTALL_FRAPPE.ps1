# ⚡ FRAPPE INSTALLATION AUTOMATION SCRIPT
# Automated Frappe/ERPNext installation for Windows via WSL 2

Write-Host "🏗️ FRAPPE INSTALLATION SCRIPT" -ForegroundColor Cyan
Write-Host "=============================" -ForegroundColor Cyan
Write-Host ""

# Check if running on Windows
if ($PSVersionTable.PSVersion.Major -lt 5) {
    Write-Host "❌ This script requires PowerShell 5.0 or later" -ForegroundColor Red
    exit 1
}

Write-Host "This script will install:" -ForegroundColor Yellow
Write-Host "  ✓ WSL 2 (Windows Subsystem for Linux)" -ForegroundColor Gray
Write-Host "  ✓ Ubuntu 22.04" -ForegroundColor Gray
Write-Host "  ✓ Frappe/ERPNext" -ForegroundColor Gray
Write-Host "  ✓ MariaDB database" -ForegroundColor Gray
Write-Host "  ✓ All dependencies" -ForegroundColor Gray
Write-Host ""
Write-Host "⏱️  Estimated time: 30-60 minutes" -ForegroundColor Yellow
Write-Host ""

$continue = Read-Host "Continue with installation? (Y/N)"
if ($continue -ne "Y" -and $continue -ne "y") {
    Write-Host "Installation cancelled." -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "Step 1/6: Installing WSL 2..." -ForegroundColor Cyan
Write-Host "==============================" -ForegroundColor Cyan

# Check if WSL is already installed
$wslInstalled = $false
try {
    $wslVersion = wsl --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        $wslInstalled = $true
        Write-Host "✅ WSL is already installed" -ForegroundColor Green
    }
}
catch {
    Write-Host "⚙️  WSL not found, will install..." -ForegroundColor Yellow
}

if (-not $wslInstalled) {
    Write-Host "Installing WSL 2..." -ForegroundColor Yellow
    wsl --install --no-distribution
    
    Write-Host ""
    Write-Host "⚠️  IMPORTANT: Your computer needs to restart!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "After restart, run this script again." -ForegroundColor Yellow
    Write-Host ""
    $restart = Read-Host "Restart now? (Y/N)"
    if ($restart -eq "Y" -or $restart -eq "y") {
        Restart-Computer -Confirm
    }
    exit 0
}

Write-Host ""
Write-Host "Step 2/6: Installing Ubuntu..." -ForegroundColor Cyan
Write-Host "==============================" -ForegroundColor Cyan

# Check if Ubuntu is installed
$ubuntuInstalled = wsl -l -q | Select-String "Ubuntu"

if (-not $ubuntuInstalled) {
    Write-Host "Installing Ubuntu 22.04..." -ForegroundColor Yellow
    wsl --install -d Ubuntu-22.04
    
    Write-Host ""
    Write-Host "⚠️  Set up your Ubuntu username and password" -ForegroundColor Yellow
    Write-Host "   (Remember these credentials!)" -ForegroundColor Yellow
    Write-Host ""
} else {
    Write-Host "✅ Ubuntu is already installed" -ForegroundColor Green
}

Write-Host ""
Write-Host "Step 3/6: Updating Ubuntu..." -ForegroundColor Cyan
Write-Host "============================" -ForegroundColor Cyan

Write-Host "Updating package lists..." -ForegroundColor Gray
wsl -d Ubuntu-22.04 -- sudo apt update

Write-Host "Upgrading packages..." -ForegroundColor Gray
wsl -d Ubuntu-22.04 -- sudo apt upgrade -y

Write-Host "✅ Ubuntu updated" -ForegroundColor Green

Write-Host ""
Write-Host "Step 4/6: Installing dependencies..." -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan

$installScript = @'
#!/bin/bash

echo "Installing required packages..."
sudo apt install -y \
    git \
    python3-dev \
    python3-pip \
    python3-setuptools \
    python3-venv \
    python3-distutils \
    software-properties-common \
    mariadb-server \
    mariadb-client \
    redis-server \
    nodejs \
    npm \
    yarn \
    xvfb \
    libfontconfig \
    wkhtmltopdf \
    libmysqlclient-dev \
    curl \
    supervisor \
    nginx

echo "✅ Dependencies installed"

# Configure MariaDB
echo "Configuring MariaDB..."
sudo systemctl start mariadb
sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED BY 'frappe';"
sudo mysql -e "FLUSH PRIVILEGES;"

# Configure my.cnf
echo "Configuring MariaDB settings..."
sudo tee -a /etc/mysql/my.cnf > /dev/null <<EOL

[mysqld]
character-set-client-handshake = FALSE
character-set-server = utf8mb4
collation-server = utf8mb4_unicode_ci

[mysql]
default-character-set = utf8mb4
EOL

sudo systemctl restart mariadb
echo "✅ MariaDB configured"
'@

# Save script to temp file
$tempScript = [System.IO.Path]::GetTempFileName() + ".sh"
$installScript | Set-Content -Path $tempScript -Encoding ASCII

# Copy to WSL
$wslTempPath = wsl -d Ubuntu-22.04 -- wslpath "'$tempScript'"
wsl -d Ubuntu-22.04 -- cp $tempScript /tmp/install-deps.sh

# Run script
wsl -d Ubuntu-22.04 -- bash /tmp/install-deps.sh

Write-Host ""
Write-Host "Step 5/6: Installing Frappe..." -ForegroundColor Cyan
Write-Host "==============================" -ForegroundColor Cyan

$frappeScript = @'
#!/bin/bash

# Install bench
echo "Installing Frappe Bench..."
sudo pip3 install frappe-bench

# Create bench directory
echo "Creating bench directory..."
cd ~
bench init --frappe-branch version-14 frappe-bench --verbose

# Start services
cd frappe-bench
bench start --bg

# Create new site
echo "Creating new site..."
bench new-site hospitality.local \
    --mariadb-root-password frappe \
    --admin-password admin

# Install ERPNext
echo "Installing ERPNext..."
bench get-app --branch version-14 erpnext
bench --site hospitality.local install-app erpnext

# Install hospitality module
echo "Installing Hospitality module..."
bench --site hospitality.local install-app hospitality

# Set as default site
bench use hospitality.local

# Generate API keys
echo "Generating API keys..."
bench --site hospitality.local add-api-key Administrator --key-type api_key

echo ""
echo "✅ Frappe installation complete!"
echo ""
echo "Site URL: http://localhost:8000"
echo "Username: Administrator"
echo "Password: admin"
echo ""
echo "To start Frappe:"
echo "  wsl"
echo "  cd ~/frappe-bench"
echo "  bench start"
echo ""
'@

$frappeScriptPath = [System.IO.Path]::GetTempFileName() + ".sh"
$frappeScript | Set-Content -Path $frappeScriptPath -Encoding ASCII

# Copy and run
wsl -d Ubuntu-22.04 -- cp $frappeScriptPath /tmp/install-frappe.sh
wsl -d Ubuntu-22.04 -- bash /tmp/install-frappe.sh

Write-Host ""
Write-Host "Step 6/6: Final configuration..." -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan

Write-Host "Creating startup script..." -ForegroundColor Gray

$startupScript = @'
#!/bin/bash
cd ~/frappe-bench
bench start
'@

$startupScriptPath = [System.IO.Path]::GetTempFileName() + ".sh"
$startupScript | Set-Content -Path $startupScriptPath -Encoding ASCII

wsl -d Ubuntu-22.04 -- cp $startupScriptPath /tmp/start-frappe.sh
wsl -d Ubuntu-22.04 -- chmod +x /tmp/start-frappe.sh

Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "🎊 INSTALLATION COMPLETE!" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Frappe is installed and ready to use!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 CREDENTIALS:" -ForegroundColor Cyan
Write-Host "   Site URL:  http://localhost:8000" -ForegroundColor White
Write-Host "   Username:  Administrator" -ForegroundColor White
Write-Host "   Password:  admin" -ForegroundColor White
Write-Host ""
Write-Host "📋 DATABASE:" -ForegroundColor Cyan
Write-Host "   MySQL User: root" -ForegroundColor White
Write-Host "   MySQL Pass: frappe" -ForegroundColor White
Write-Host ""
Write-Host "🚀 TO START FRAPPE:" -ForegroundColor Cyan
Write-Host "   1. Open PowerShell/Terminal" -ForegroundColor White
Write-Host "   2. Type: wsl" -ForegroundColor White
Write-Host "   3. Type: cd ~/frappe-bench" -ForegroundColor White
Write-Host "   4. Type: bench start" -ForegroundColor White
Write-Host ""
Write-Host "🔗 TO CONNECT FRONTEND:" -ForegroundColor Cyan
Write-Host "   1. Get API Key from Frappe UI" -ForegroundColor White
Write-Host "   2. Add to Vercel environment:" -ForegroundColor White
Write-Host "      FRAPPE_API_URL=http://localhost:8000" -ForegroundColor Gray
Write-Host "      FRAPPE_API_KEY=your-key" -ForegroundColor Gray
Write-Host "      FRAPPE_API_SECRET=your-secret" -ForegroundColor Gray
Write-Host ""
Write-Host "📚 DOCUMENTATION:" -ForegroundColor Cyan
Write-Host "   See: WINDOWS_FRAPPE_SETUP_GUIDE.md" -ForegroundColor White
Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

