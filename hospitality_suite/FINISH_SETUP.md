# 🚀 Finish Setup - Remaining Steps

## Current Status
- ✅ Dependencies installation in progress (2-3 minutes)
- ⏳ Waiting for Frappe Bench creation to begin
- ⏳ Remaining steps to complete

## Steps to Complete

### Step 1: Create Frappe Bench (if not done)
```bash
wsl
cd ~
pip3 install frappe-bench
bench init frappe-bench --python python3
```

### Step 2: Copy Hospitality Suite App
```bash
cd ~/frappe-bench
cp -r /mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite/hospitality_suite apps/hospitality_suite
```

### Step 3: Get ERPNext
```bash
cd ~/frappe-bench
bench get-app erpnext --branch version-15
```

### Step 4: Create Site
```bash
cd ~/frappe-bench
bench new-site hospitality-one.local --admin-password admin --db-root-password admin --no-mariadb-socket
```

### Step 5: Install Apps
```bash
cd ~/frappe-bench
bench --site hospitality-one.local install-app erpnext
bench --site hospitality-one.local install-app hospitality_suite
```

### Step 6: Create All DocTypes
```bash
cd ~/frappe-bench
bench --site hospitality-one.local console
```

Then in the Python console:
```python
exec(open('apps/hospitality_suite/hospitality_suite/utils/create_all_doctypes.py').read())
result = create_all_doctypes()
print(f"Created {len(result.get('created', []))} DocTypes")
```

### Step 7: Generate Sample Data
Still in the console:
```python
from hospitality_suite.utils.sample_data_generator import generate_all_sample_data
generate_all_sample_data()
print("Sample data generated")
exit()
```

### Step 8: Start Server
```bash
cd ~/frappe-bench
bench start
```

## Access URLs
- **ERPNext Desk**: http://localhost:8000
- **Login**: Administrator / admin
- **Modern Interface**: http://localhost:8000/modern-desk
- **Consumer Portal**: http://localhost:8000/consumer
- **Operator Dashboard**: http://localhost:8000/operator
- **Marketplace**: http://localhost:8000/marketplace
- **Kitchen Display**: http://localhost:8000/kitchen-display

## Quick Run Script

Once dependencies are ready, run this script:

```bash
wsl
cd /mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite
chmod +x complete_setup.sh
./complete_setup.sh
```

Or run commands step by step as shown above.

