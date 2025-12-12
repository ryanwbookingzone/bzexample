# Complete Frappe Open Source Apps Installation Guide

This guide installs **all Frappe open source offerings** from GitHub according to the COMPREHENSIVE_FRAPPE_REBUILD_PRD.md plan.

## Frappe Open Source Apps to Install

1. **Frappe Framework** (core) - Automatically installed with Bench
2. **ERPNext** - Comprehensive ERP System
3. **HRMS** - Human Resource Management System  
4. **CRM** - Customer Relationship Management
5. **Wiki** - Documentation and Knowledge Base
6. **Lending** - Loan Management System

## Prerequisites

- Python 3.10+
- Node.js 16+
- Git
- MariaDB 10.6+ (or use Docker)
- 20GB+ free disk space
- 4GB+ RAM (8GB+ recommended)

## Installation Steps

### Step 1: Install Frappe Bench

```powershell
# Windows PowerShell
pip install frappe-bench --user

# Linux/Mac
pip3 install frappe-bench --user
```

### Step 2: Create Frappe Bench

```bash
# Navigate to project directory
cd c:\Users\ryanw\Downloads\bookingzone

# Create bench (takes 10-20 minutes)
bench init frappe-bench --python python3 --frappe-branch version-15

# Navigate to bench
cd frappe-bench
```

### Step 3: Install All Frappe Apps

```bash
# Install ERPNext
bench get-app erpnext --branch version-15

# Install HRMS
bench get-app hrms --branch version-15

# Install CRM
bench get-app crm --branch version-15

# Install Wiki
bench get-app wiki --branch version-15

# Install Lending
bench get-app lending --branch version-15
```

### Step 4: Create Site

```bash
# Create new site
bench new-site hospitality-one.local

# When prompted:
# - Admin password: (choose a strong password)
# - MariaDB root password: (your MariaDB root password)
```

**Alternative (auto-password):**
```bash
bench new-site hospitality-one.local --admin-password admin --db-root-password admin --no-mariadb-socket
```

### Step 5: Install Apps on Site

```bash
# Install ERPNext
bench --site hospitality-one.local install-app erpnext

# Install HRMS
bench --site hospitality-one.local install-app hrms

# Install CRM
bench --site hospitality-one.local install-app crm

# Install Wiki
bench --site hospitality-one.local install-app wiki

# Install Lending
bench --site hospitality-one.local install-app lending
```

### Step 6: Install Hospitality Suite (Custom App)

```bash
# Copy hospitality_suite to apps directory
# (if it exists in the project)
cp -r ../hospitality_suite apps/hospitality_suite

# Install on site
bench --site hospitality-one.local install-app hospitality_suite
```

### Step 7: Update All Apps

```bash
# Update all apps to latest versions
bench update --no-backup
```

## Start Development Server

```bash
# Start bench (runs web server, background jobs, etc.)
bench start

# Access at: http://localhost:8000
# Login: Administrator / [your password]
```

## Available Modules After Installation

### ERPNext Modules:
- **Accounting & Finance** - Chart of Accounts, GL, AR, AP, Financial Statements
- **Inventory Management** - Stock, Warehouses, Items, BOM, Stock Ledger
- **Manufacturing** - Work Orders, Production Planning, Job Cards
- **Sales** - Quotations, Sales Orders, Invoices, Customers
- **Purchasing** - Purchase Orders, Suppliers, Receipts
- **Projects** - Project Management, Tasks, Timesheets
- **Assets** - Asset Management, Depreciation
- **Quality** - Quality Inspections, Quality Procedures

### HRMS Modules:
- **Employee Management** - Employee Master, Organizational Chart
- **Attendance** - Attendance Tracking, Shift Management
- **Leave Management** - Leave Applications, Leave Types, Leave Balance
- **Payroll** - Salary Structure, Payroll Processing, Tax Calculations
- **Recruitment** - Job Openings, Job Applicants, Interview Scheduling
- **Training** - Training Programs, Training Events, Training Results
- **Performance** - Appraisals, Goals, Feedback

### CRM Modules:
- **Lead Management** - Lead Capture, Lead Qualification
- **Opportunity Tracking** - Sales Pipeline, Opportunity Management
- **Customer Management** - Customer Profiles, Contact Management
- **Campaign Management** - Marketing Campaigns, Email Campaigns
- **Sales Analytics** - Sales Reports, Conversion Metrics

### Wiki Module:
- **Documentation** - Knowledge Base, Articles, Categories
- **Collaboration** - Team Documentation, Version Control

### Lending Module:
- **Loan Management** - Loan Applications, Loan Disbursement
- **Loan Repayment** - Repayment Tracking, Interest Calculations
- **Loan Portfolio** - Portfolio Management, Risk Assessment

## Updating Apps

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

## Troubleshooting

### MariaDB Connection Issues
```bash
# Check if MariaDB is running
# Windows
net start mariadb

# Linux
sudo systemctl start mariadb

# Or use Docker
docker run -d -p 3306:3306 --name mariadb -e MYSQL_ROOT_PASSWORD=admin mariadb:10.6
```

### Bench Command Not Found
```bash
# Add to PATH (Windows)
# Add Python Scripts directory to PATH:
# C:\Users\<username>\AppData\Roaming\Python\Python311\Scripts

# Linux/Mac
export PATH="$HOME/.local/bin:$PATH"
# Add to ~/.bashrc or ~/.zshrc
```

### Port Already in Use
```bash
# Change port in site_config.json
# Or stop other services using port 8000
```

## Next Steps

After installation:

1. **Configure ERPNext** - Set up Company, Chart of Accounts, Fiscal Year
2. **Set up HRMS** - Configure Payroll, Leave Types, Attendance Settings
3. **Configure CRM** - Set up Sales Pipeline, Lead Sources
4. **Install Hospitality Suite** - Custom modules for booking and entertainment
5. **Create Sample Data** - Generate test data for development

## Documentation Links

- Frappe Framework: https://docs.frappe.io
- ERPNext: https://docs.erpnext.com
- HRMS: https://docs.erpnext.com/docs/user/manual/en/human-resources
- CRM: https://docs.erpnext.com/docs/user/manual/en/CRM
- Wiki: https://github.com/frappe/wiki
- Lending: https://github.com/frappe/lending

## GitHub Repositories

- Frappe Framework: https://github.com/frappe/frappe
- ERPNext: https://github.com/frappe/erpnext
- HRMS: https://github.com/frappe/hrms
- CRM: https://github.com/frappe/crm
- Wiki: https://github.com/frappe/wiki
- Lending: https://github.com/frappe/lending

