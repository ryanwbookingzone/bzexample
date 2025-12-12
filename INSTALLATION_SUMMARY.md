# Frappe Open Source Apps Installation Summary

## ✅ What Has Been Prepared

I've created comprehensive installation scripts and guides for installing **all Frappe open source offerings**:

### Created Files:

1. **`INSTALL_ALL_FRAPPE_APPS.ps1`** - PowerShell script for Windows (requires WSL)
2. **`INSTALL_ALL_FRAPPE_APPS.sh`** - Bash script for Linux/Mac/WSL
3. **`INSTALL_IN_WSL.sh`** - Automated WSL installation script
4. **`FRAPPE_INSTALLATION_GUIDE.md`** - Complete installation guide
5. **`WSL_INSTALLATION_INSTRUCTIONS.md`** - WSL-specific instructions

## 📦 Frappe Apps to Install

According to the COMPREHENSIVE_FRAPPE_REBUILD_PRD.md plan, install these apps:

1. **Frappe Framework** (core) - Automatically installed with Bench
2. **ERPNext** - Comprehensive ERP System
   - Accounting & Finance
   - Inventory Management
   - Manufacturing
   - Sales & Purchasing
   - Projects & Assets
3. **HRMS** - Human Resource Management System
   - Employee Management
   - Attendance & Leave
   - Payroll
   - Recruitment & Training
4. **CRM** - Customer Relationship Management
   - Lead Management
   - Opportunity Tracking
   - Campaign Management
5. **Wiki** - Documentation and Knowledge Base
6. **Lending** - Loan Management System

## 🚀 Installation Methods

### Method 1: WSL (Recommended for Windows)

Frappe Bench requires a Unix-like environment. On Windows, use WSL2:

```bash
# 1. Install WSL Ubuntu (if not installed)
wsl --install Ubuntu

# 2. Open WSL Ubuntu terminal

# 3. Run installation script
cd /mnt/c/Users/ryanw/Downloads/bookingzone
bash INSTALL_IN_WSL.sh
```

### Method 2: Manual Installation in WSL

Follow the step-by-step guide in `WSL_INSTALLATION_INSTRUCTIONS.md`

### Method 3: Docker

Use Docker for containerized installation (see `DOCKER_SETUP.md`)

## 📋 Installation Steps Summary

1. **Install Prerequisites**
   - Python 3.10+
   - Node.js 16+
   - Git
   - MariaDB 10.6+
   - Redis

2. **Install Frappe Bench**
   ```bash
   pip3 install frappe-bench --user
   export PATH="$HOME/.local/bin:$PATH"
   ```

3. **Create Bench**
   ```bash
   bench init frappe-bench --python python3 --frappe-branch version-15
   cd frappe-bench
   ```

4. **Install All Apps**
   ```bash
   bench get-app erpnext --branch version-15
   bench get-app hrms --branch version-15
   bench get-app crm --branch version-15
   bench get-app wiki --branch version-15
   bench get-app lending --branch version-15
   ```

5. **Create Site**
   ```bash
   bench new-site hospitality-one.local --admin-password admin --db-root-password admin
   ```

6. **Install Apps on Site**
   ```bash
   bench --site hospitality-one.local install-app erpnext
   bench --site hospitality-one.local install-app hrms
   bench --site hospitality-one.local install-app crm
   bench --site hospitality-one.local install-app wiki
   bench --site hospitality-one.local install-app lending
   ```

7. **Start Server**
   ```bash
   bench start
   ```

8. **Access**
   - URL: http://localhost:8000
   - Login: Administrator / admin

## 🔄 Updating Apps

To update all apps to latest versions:

```bash
cd frappe-bench
bench update
```

To update specific app:

```bash
bench update --app erpnext
bench update --app hrms
```

## 📚 Documentation

- **Frappe Framework**: https://docs.frappe.io
- **ERPNext**: https://docs.erpnext.com
- **HRMS**: https://docs.erpnext.com/docs/user/manual/en/human-resources
- **CRM**: https://docs.erpnext.com/docs/user/manual/en/CRM
- **Wiki**: https://github.com/frappe/wiki
- **Lending**: https://github.com/frappe/lending

## 🎯 Next Steps After Installation

1. **Configure ERPNext**
   - Set up Company (Setup → Company → New Company)
   - Configure Chart of Accounts
   - Set Fiscal Year
   - Create Users and Roles

2. **Set up HRMS**
   - Configure Payroll Settings
   - Set up Leave Types
   - Configure Attendance Settings

3. **Configure CRM**
   - Set up Sales Pipeline
   - Configure Lead Sources
   - Set up Email Templates

4. **Install Hospitality Suite** (Custom App)
   - Copy `hospitality_suite` to `frappe-bench/apps/`
   - Install: `bench --site hospitality-one.local install-app hospitality_suite`

5. **Generate Sample Data**
   - Use ERPNext's sample data generator
   - Or use custom sample data scripts

## ⚠️ Important Notes

- **Windows Users**: Must use WSL2 (Windows Subsystem for Linux)
- **MariaDB**: Must be running before creating site
- **Port 8000**: Must be available (or change in site_config.json)
- **Disk Space**: Requires 20GB+ free space
- **RAM**: Requires 4GB+ (8GB+ recommended)

## 🐛 Troubleshooting

See `WSL_INSTALLATION_INSTRUCTIONS.md` for detailed troubleshooting guide.

## 📝 Installation Status

- ✅ Installation scripts created
- ✅ Installation guides created
- ⏳ Ready for execution (requires WSL Ubuntu)

**To proceed**: Open WSL Ubuntu terminal and run `INSTALL_IN_WSL.sh`

