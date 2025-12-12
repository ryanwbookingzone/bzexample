#!/bin/bash
# Install Frappe as non-root user

set -e

echo "🚀 Installing Frappe as non-root user"
echo "======================================"
echo ""

# Create frappe user if doesn't exist
if ! id frappe &>/dev/null; then
    echo "Creating frappe user..."
    sudo useradd -m -s /bin/bash frappe
    echo "frappe:frappe" | sudo chpasswd
    sudo usermod -aG sudo frappe
    echo "✅ User created"
else
    echo "✅ User already exists"
fi

# Install bench for frappe user
echo ""
echo "Installing Frappe Bench for frappe user..."
sudo -u frappe bash << 'EOF'
pip3 install frappe-bench --user --quiet
export PATH="$HOME/.local/bin:$PATH"

cd /tmp

echo "Creating Frappe Bench..."
bench init frappe-bench --python python3 --frappe-branch version-15

cd frappe-bench

echo "Installing apps..."
bench get-app erpnext --branch version-15
bench get-app hrms --branch version-15
bench get-app crm --branch version-15
bench get-app wiki --branch version-15
bench get-app lending --branch version-15

echo "Creating site..."
bench new-site hospitality-one.local --admin-password admin --db-root-password admin --no-mariadb-socket

echo "Installing apps on site..."
bench --site hospitality-one.local install-app erpnext
bench --site hospitality-one.local install-app hrms
bench --site hospitality-one.local install-app crm
bench --site hospitality-one.local install-app wiki
bench --site hospitality-one.local install-app lending

echo "✅ Installation complete!"
echo "Bench location: /tmp/frappe-bench"
EOF

echo ""
echo "✅ All done!"
echo "To access: sudo -u frappe bash -c 'cd /tmp/frappe-bench && bench start'"

