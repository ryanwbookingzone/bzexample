# 🚀 Official Frappe Setup - From GitHub

## Using Official Frappe Bench Method

I've updated the setup to use the **official Frappe Bench installation** method from GitHub:

### Changes Made

1. **Official Bench Init**: Using `--frappe-branch version-15` flag
2. **GitHub Sources**: Getting Frappe and ERPNext directly from GitHub
3. **Complete Setup**: All steps automated in docker-compose

### Setup Steps (Automated)

1. ✅ **Create Bench** - Official Frappe Bench (version-15)
2. ✅ **Get ERPNext** - From GitHub (version-15 branch)
3. ✅ **Copy App** - Hospitality Suite app
4. ✅ **Create Site** - hospitality-one.local
5. ✅ **Install Apps** - ERPNext + Hospitality Suite
6. ✅ **Create DocTypes** - All 122 DocTypes
7. ✅ **Generate Data** - Sample data (Disney, Bowlero, AMC)
8. ✅ **Start Server** - Frappe development server

### What's Different

- **Official Method**: Using `bench init --frappe-branch version-15`
- **GitHub Direct**: Getting Frappe framework from GitHub
- **Complete Automation**: All steps in one command
- **Proper User**: Running as frappe user (not root)

### Expected Timeline

- **Bench Creation**: 3-5 minutes (downloads from GitHub)
- **ERPNext Download**: 2-3 minutes
- **Site Setup**: 2-3 minutes
- **DocTypes & Data**: 2-3 minutes
- **Total**: ~10-15 minutes

### Access URLs (After Setup)

- **ERPNext Desk**: http://localhost:8000
- **Login**: Administrator / admin
- **Modern Interface**: http://localhost:8000/modern-desk
- **Consumer Portal**: http://localhost:8000/consumer
- **Operator Dashboard**: http://localhost:8000/operator
- **Marketplace**: http://localhost:8000/marketplace

---

**Status**: Using official Frappe setup method
**Source**: GitHub (frappe/frappe, frappe/erpnext)

