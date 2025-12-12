#!/bin/bash
set -e
cd /home/frappe
echo "Starting Frappe installation..."
echo "Step 1: Initialize bench..."
bench init frappe-bench --python python3 --frappe-branch version-15
cd frappe-bench
echo "Step 2: Get ERPNext..."
bench get-app erpnext --branch version-15
echo "Step 3: Get HRMS..."
bench get-app hrms --branch version-15
echo "Step 4: Get CRM..."
bench get-app crm --branch version-15
echo "Step 5: Get Wiki..."
bench get-app wiki --branch version-15
echo "Step 6: Get Lending..."
bench get-app lending --branch version-15
echo "Step 7: Create site..."
bench new-site hospitality-one.local --admin-password admin --mariadb-root-password admin
echo "Step 8: Install ERPNext..."
bench --site hospitality-one.local install-app erpnext
echo "Step 9: Install HRMS..."
bench --site hospitality-one.local install-app hrms
echo "Step 10: Install CRM..."
bench --site hospitality-one.local install-app crm
echo "Step 11: Install Wiki..."
bench --site hospitality-one.local install-app wiki
echo "Step 12: Install Lending..."
bench --site hospitality-one.local install-app lending
echo "INSTALLATION COMPLETE!"
echo "To start: bench start"

