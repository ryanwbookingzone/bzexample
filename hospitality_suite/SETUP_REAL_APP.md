# Setting Up REAL Frappe Application
## Actual Working Application - Not Just Demos

## Prerequisites Check

```bash
# Check Python version (need 3.10+)
python --version

# Check Node.js version (need 16+)
node --version

# Check if MariaDB is installed
mysql --version

# Check if Redis is installed
redis-cli --version
```

## Step 1: Install Frappe Bench

```bash
# Install bench CLI
pip3 install frappe-bench

# Verify installation
bench --version
```

## Step 2: Initialize Bench

```bash
# Create bench directory
bench init frappe-bench --python python3

# Navigate to bench
cd frappe-bench
```

## Step 3: Create Site

```bash
# Create new site
bench new-site hospitality-one.local

# When prompted:
# - Set admin password (remember this!)
# - Choose MariaDB root password
```

## Step 4: Install ERPNext

```bash
# Get ERPNext app
bench get-app erpnext --branch version-15

# Install ERPNext on your site
bench --site hospitality-one.local install-app erpnext
```

## Step 5: Install Hospitality Suite

```bash
# Copy hospitality_suite to apps directory
# (Already in the project, just need to link it)
bench get-app hospitality_suite https://github.com/your-repo/hospitality_suite
# OR if local:
# Copy hospitality_suite folder to frappe-bench/apps/

# Install the app
bench --site hospitality-one.local install-app hospitality_suite
```

## Step 6: Start Development Server

```bash
# Start bench (runs web server, background jobs, etc.)
bench start

# Access at: http://localhost:8000
# Login: Administrator / [your password]
```

## Step 7: Generate Sample Data

```bash
# Via console
bench --site hospitality-one.local console

# In Python console:
from hospitality_suite.utils.sample_data_generator import generate_all_sample_data
generate_all_sample_data()
```

## Step 8: Access Real Application

- **Frappe Desk**: http://localhost:8000
- **Consumer Portal**: http://localhost:8000/consumer
- **Operator Dashboard**: http://localhost:8000/operator
- **Marketplace**: http://localhost:8000/marketplace

## What You Get

✅ **Real Database** - MariaDB with actual data
✅ **Real DocTypes** - Booking, Outlet, Service, etc.
✅ **Real API** - RESTful APIs for all operations
✅ **Real Authentication** - User login and permissions
✅ **Real Workflows** - Booking flows, check-in, etc.
✅ **Real Reports** - Actual data reports
✅ **Real Integrations** - 11 Labs voice, AI orchestration

## Next Steps After Setup

1. Create DocTypes via UI or JSON files
2. Set up workflows
3. Configure permissions
4. Add custom fields
5. Create reports
6. Set up email templates
7. Configure payment gateways

