# WSL Installation Instructions for Frappe Apps

Frappe Bench requires a Unix-like environment. On Windows, use **WSL2 (Windows Subsystem for Linux)**.

## Quick Start

### Option 1: Run Installation Script in WSL

1. **Open WSL Ubuntu** (install if needed):
   ```powershell
   wsl --install Ubuntu
   ```

2. **Run the installation script**:
   ```bash
   # In WSL Ubuntu terminal
   cd /mnt/c/Users/ryanw/Downloads/bookingzone
   bash INSTALL_IN_WSL.sh
   ```

### Option 2: Manual Installation in WSL

1. **Open WSL Ubuntu terminal**

2. **Install dependencies**:
   ```bash
   sudo apt-get update
   sudo apt-get install -y python3-dev python3-pip python3-venv git curl wget mariadb-server mariadb-client redis-server nodejs npm
   ```

3. **Start services**:
   ```bash
   sudo systemctl start mariadb
   sudo systemctl start redis-server
   ```

4. **Install Frappe Bench**:
   ```bash
   pip3 install frappe-bench --user
   export PATH="$HOME/.local/bin:$PATH"
   echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
   ```

5. **Navigate to project**:
   ```bash
   cd /mnt/c/Users/ryanw/Downloads/bookingzone
   ```

6. **Create bench**:
   ```bash
   bench init frappe-bench --python python3 --frappe-branch version-15
   cd frappe-bench
   ```

7. **Install all Frappe apps**:
   ```bash
   bench get-app erpnext --branch version-15
   bench get-app hrms --branch version-15
   bench get-app crm --branch version-15
   bench get-app wiki --branch version-15
   bench get-app lending --branch version-15
   ```

8. **Create site**:
   ```bash
   bench new-site hospitality-one.local --admin-password admin --db-root-password admin --no-mariadb-socket
   ```

9. **Install apps on site**:
   ```bash
   bench --site hospitality-one.local install-app erpnext
   bench --site hospitality-one.local install-app hrms
   bench --site hospitality-one.local install-app crm
   bench --site hospitality-one.local install-app wiki
   bench --site hospitality-one.local install-app lending
   ```

10. **Start server**:
    ```bash
    bench start
    ```

## Accessing from Windows

After starting the server in WSL, access it from Windows browser:
- **URL**: http://localhost:8000
- **Login**: Administrator / admin

## File Access

- **WSL → Windows**: Files in `/mnt/c/Users/ryanw/Downloads/bookingzone` are accessible from WSL
- **Windows → WSL**: Files in WSL home directory (`~/frappe-bench`) are accessible from Windows Explorer at `\\wsl$\Ubuntu\home\<username>\frappe-bench`

## Troubleshooting

### WSL Not Installed
```powershell
# Install WSL2
wsl --install Ubuntu
# Restart computer after installation
```

### MariaDB Not Starting
```bash
# Start MariaDB manually
sudo service mariadb start

# Or install MariaDB in WSL
sudo apt-get install mariadb-server
sudo mysql_secure_installation
```

### Port Already in Use
```bash
# Check what's using port 8000
sudo netstat -tulpn | grep 8000

# Kill process or change port in site_config.json
```

### Bench Command Not Found
```bash
# Add to PATH
export PATH="$HOME/.local/bin:$PATH"
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

## Next Steps

After installation completes:

1. **Access ERPNext**: http://localhost:8000
2. **Set up Company**: Go to Setup → Company → New Company
3. **Configure Chart of Accounts**: Setup → Chart of Accounts
4. **Install Hospitality Suite**: If custom app exists
5. **Generate Sample Data**: For testing

## Alternative: Docker Installation

If WSL is not preferred, use Docker:

```bash
# Run Frappe in Docker
docker run -d \
  --name frappe-bench \
  -p 8000:8000 \
  -v frappe-data:/home/frappe/frappe-bench \
  frappe/bench:latest
```

See `DOCKER_SETUP.md` for detailed Docker instructions.

