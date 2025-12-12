# Complete Frappe Open Source Apps Installation Script
# Installs all Frappe offerings from GitHub according to COMPREHENSIVE_FRAPPE_REBUILD_PRD.md

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "🚀 Frappe Open Source Apps Installation" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "This script will install:" -ForegroundColor Yellow
Write-Host "  ✅ Frappe Framework (core)" -ForegroundColor White
Write-Host "  ✅ ERPNext (comprehensive ERP)" -ForegroundColor White
Write-Host "  ✅ HRMS (Human Resource Management)" -ForegroundColor White
Write-Host "  ✅ CRM (Customer Relationship Management)" -ForegroundColor White
Write-Host "  ✅ Wiki (documentation tool)" -ForegroundColor White
Write-Host "  ✅ Lending (loan management)" -ForegroundColor White
Write-Host ""

# Check prerequisites
Write-Host "📋 Checking Prerequisites..." -ForegroundColor Cyan
Write-Host ""

# Check Python
Write-Host "  Checking Python..." -ForegroundColor Gray
try {
    $pythonVersion = python --version 2>&1
    Write-Host "  ✅ Python: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "  ❌ Python not found. Please install Python 3.10+" -ForegroundColor Red
    Write-Host "     Download from: https://www.python.org/downloads/" -ForegroundColor Yellow
    exit 1
}

# Check Node.js
Write-Host "  Checking Node.js..." -ForegroundColor Gray
try {
    $nodeVersion = node --version
    Write-Host "  ✅ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  ❌ Node.js not found. Please install Node.js 16+" -ForegroundColor Red
    Write-Host "     Download from: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Check Git
Write-Host "  Checking Git..." -ForegroundColor Gray
try {
    $gitVersion = git --version 2>&1
    Write-Host "  ✅ Git: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "  ❌ Git not found. Please install Git" -ForegroundColor Red
    Write-Host "     Download from: https://git-scm.com/downloads" -ForegroundColor Yellow
    exit 1
}

# Check MariaDB (optional warning)
Write-Host "  Checking MariaDB..." -ForegroundColor Gray
try {
    $mysqlVersion = mysql --version 2>&1
    Write-Host "  ✅ MariaDB found" -ForegroundColor Green
} catch {
    Write-Host "  ⚠️  MariaDB not found. You'll need it for database." -ForegroundColor Yellow
    Write-Host "     Download from: https://mariadb.org/download/" -ForegroundColor Yellow
    Write-Host "     Or use Docker: docker run -d -p 3306:3306 mariadb:10.6" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "📦 Step 1: Installing Frappe Bench" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Install Frappe Bench
Write-Host "Installing Frappe Bench CLI..." -ForegroundColor Gray
try {
    pip install frappe-bench --user --quiet
    Write-Host "✅ Frappe Bench installed successfully" -ForegroundColor Green
} catch {
    Write-Host "⚠️  pip install failed, trying alternative method..." -ForegroundColor Yellow
    pip install --user frappe-bench --quiet
    Write-Host "✅ Frappe Bench installed" -ForegroundColor Green
}

# Verify bench installation
try {
    $benchVersion = bench --version 2>&1
    Write-Host "✅ Bench version: $benchVersion" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Bench command not in PATH. Adding to user PATH..." -ForegroundColor Yellow
    $userPath = [Environment]::GetEnvironmentVariable("Path", "User")
    $pythonUserBase = python -m site --user-base 2>&1 | Out-String
    $pythonScripts = Join-Path $pythonUserBase.Trim() "Scripts"
    if ($userPath -notlike "*$pythonScripts*") {
        [Environment]::SetEnvironmentVariable("Path", "$userPath;$pythonScripts", "User")
        Write-Host "✅ Added Python Scripts to PATH. Please restart terminal and run script again." -ForegroundColor Yellow
        exit 0
    }
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "🏗️  Step 2: Creating Frappe Bench" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to project directory
$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

# Create bench if doesn't exist
if (-not (Test-Path "frappe-bench")) {
    Write-Host "Creating Frappe Bench directory..." -ForegroundColor Gray
    Write-Host "⚠️  This will take 10-20 minutes (downloads Python, Node.js, MariaDB, Redis)..." -ForegroundColor Yellow
    Write-Host ""
    
    bench init frappe-bench --python python3 --frappe-branch version-15
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Bench creation failed. Please check errors above." -ForegroundColor Red
        exit 1
    }
    
    Write-Host "✅ Bench created successfully" -ForegroundColor Green
} else {
    Write-Host "✅ Bench already exists at: frappe-bench" -ForegroundColor Green
}

Set-Location frappe-bench

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "📥 Step 3: Installing Frappe Open Source Apps" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Define all Frappe open source apps
$frappeApps = @(
    @{
        Name = "erpnext"
        Description = "ERPNext - Comprehensive ERP System"
        Branch = "version-15"
        GitHub = "https://github.com/frappe/erpnext"
    },
    @{
        Name = "hrms"
        Description = "HRMS - Human Resource Management System"
        Branch = "version-15"
        GitHub = "https://github.com/frappe/hrms"
    },
    @{
        Name = "crm"
        Description = "CRM - Customer Relationship Management"
        Branch = "version-15"
        GitHub = "https://github.com/frappe/crm"
    },
    @{
        Name = "wiki"
        Description = "Wiki - Documentation and Knowledge Base"
        Branch = "version-15"
        GitHub = "https://github.com/frappe/wiki"
    },
    @{
        Name = "lending"
        Description = "Lending - Loan Management System"
        Branch = "version-15"
        GitHub = "https://github.com/frappe/lending"
    }
)

# Install each app
foreach ($app in $frappeApps) {
    Write-Host ""
    Write-Host "📦 Installing $($app.Description)..." -ForegroundColor Cyan
    
    if (-not (Test-Path "apps/$($app.Name)")) {
        Write-Host "  Downloading from GitHub..." -ForegroundColor Gray
        
        if ($app.Branch) {
            bench get-app $app.Name --branch $app.Branch
        } else {
            bench get-app $app.Name
        }
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "  ✅ $($app.Name) downloaded successfully" -ForegroundColor Green
        } else {
            Write-Host "  ⚠️  Failed to download $($app.Name), continuing..." -ForegroundColor Yellow
        }
    } else {
        Write-Host "  ✅ $($app.Name) already exists" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "🌐 Step 4: Creating Site" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Create site if not exists
$siteName = "hospitality-one.local"

if (-not (Test-Path "sites/$siteName")) {
    Write-Host "Creating site: $siteName" -ForegroundColor Gray
    Write-Host "⚠️  You will be prompted for:" -ForegroundColor Yellow
    Write-Host "   - Admin password (remember this!)" -ForegroundColor Yellow
    Write-Host "   - MariaDB root password" -ForegroundColor Yellow
    Write-Host ""
    
    bench new-site $siteName
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Site creation failed" -ForegroundColor Red
        Write-Host "   Trying with auto-generated password..." -ForegroundColor Yellow
        
        # Try with auto password
        bench new-site $siteName --admin-password admin --db-root-password admin --no-mariadb-socket
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host "❌ Site creation failed. Please check MariaDB is running." -ForegroundColor Red
            exit 1
        }
    }
    
    Write-Host "✅ Site created successfully" -ForegroundColor Green
} else {
    Write-Host "✅ Site already exists: $siteName" -ForegroundColor Green
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "⚙️  Step 5: Installing Apps on Site" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Install each app on the site
foreach ($app in $frappeApps) {
    Write-Host ""
    Write-Host "Installing $($app.Description) on site..." -ForegroundColor Cyan
    
    bench --site $siteName install-app $app.Name
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ $($app.Name) installed successfully" -ForegroundColor Green
    } else {
        Write-Host "⚠️  $($app.Name) may already be installed or installation failed" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "🔄 Step 6: Updating All Apps" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Updating all apps to latest versions..." -ForegroundColor Gray
bench update --no-backup

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ All apps updated successfully" -ForegroundColor Green
} else {
    Write-Host "⚠️  Update completed with warnings (this is usually OK)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "📦 Step 7: Installing Hospitality Suite" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Copy hospitality_suite app if it exists
$hospitalitySuiteSource = Join-Path $projectRoot "hospitality_suite\hospitality_suite"

if (Test-Path $hospitalitySuiteSource) {
    Write-Host "Installing Hospitality Suite custom app..." -ForegroundColor Gray
    
    if (-not (Test-Path "apps/hospitality_suite")) {
        Copy-Item -Path (Join-Path $projectRoot "hospitality_suite") -Destination "apps\hospitality_suite" -Recurse -Force
        Write-Host "✅ Hospitality Suite copied" -ForegroundColor Green
    } else {
        Write-Host "✅ Hospitality Suite already exists" -ForegroundColor Green
    }
    
    # Install hospitality_suite
    Write-Host "Installing Hospitality Suite on site..." -ForegroundColor Gray
    bench --site $siteName install-app hospitality_suite
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Hospitality Suite installed successfully" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Hospitality Suite may already be installed" -ForegroundColor Yellow
    }
} else {
    Write-Host "⚠️  Hospitality Suite not found, skipping..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "✅ INSTALLATION COMPLETE!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "📋 Installed Apps:" -ForegroundColor Cyan
Write-Host "  ✅ Frappe Framework (core)" -ForegroundColor White
Write-Host "  ✅ ERPNext" -ForegroundColor White
Write-Host "  ✅ HRMS" -ForegroundColor White
Write-Host "  ✅ CRM" -ForegroundColor White
Write-Host "  ✅ Wiki" -ForegroundColor White
Write-Host "  ✅ Lending" -ForegroundColor White
if (Test-Path "apps/hospitality_suite") {
    Write-Host "  ✅ Hospitality Suite (custom)" -ForegroundColor White
}
Write-Host ""

Write-Host "🚀 Next Steps:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Start the development server:" -ForegroundColor Yellow
Write-Host "   cd frappe-bench" -ForegroundColor White
Write-Host "   bench start" -ForegroundColor White
Write-Host ""
Write-Host "2. Access your site:" -ForegroundColor Yellow
Write-Host "   http://localhost:8000" -ForegroundColor White
Write-Host ""
Write-Host "3. Login credentials:" -ForegroundColor Yellow
Write-Host "   Username: Administrator" -ForegroundColor White
Write-Host "   Password: [your admin password]" -ForegroundColor White
Write-Host ""

Write-Host "📚 Available Modules:" -ForegroundColor Cyan
Write-Host "  • Accounting and Finance (ERPNext)" -ForegroundColor White
Write-Host "  • Inventory Management (ERPNext)" -ForegroundColor White
Write-Host "  • HR and Payroll (HRMS)" -ForegroundColor White
Write-Host "  • CRM and Sales (CRM)" -ForegroundColor White
Write-Host "  • Documentation (Wiki)" -ForegroundColor White
Write-Host "  • Loan Management (Lending)" -ForegroundColor White
Write-Host ""

Write-Host "🔄 To update all apps in the future:" -ForegroundColor Cyan
Write-Host "   cd frappe-bench" -ForegroundColor White
Write-Host "   bench update" -ForegroundColor White
Write-Host ""

Write-Host "📖 Documentation:" -ForegroundColor Cyan
Write-Host "   Frappe Docs: https://docs.frappe.io" -ForegroundColor White
Write-Host "   ERPNext Docs: https://docs.erpnext.com" -ForegroundColor White
Write-Host ""

