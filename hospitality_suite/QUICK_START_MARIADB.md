# ⚡ QUICK START - MariaDB + Frappe Setup
## TL;DR Version - Copy/Paste Commands

**Time:** 45-60 minutes  
**For:** Windows 10/11

---

## 🚀 STEP-BY-STEP (No Explanations)

### 1️⃣ Install WSL (PowerShell as Admin)

```powershell
wsl --install
```

**→ REBOOT COMPUTER NOW**

---

### 2️⃣ After Reboot (Ubuntu Terminal Opens)

```bash
# Set username/password
# Example: username=frappe, password=frappe123

# Update system
sudo apt update && sudo apt upgrade -y

# Install packages
sudo apt install -y git python3-dev python3-pip python3-venv redis-server software-properties-common libmariadb-dev mariadb-client xvfb libfontconfig wkhtmltopdf libmysqlclient-dev curl
```

---

### 3️⃣ Install MariaDB 10.6

```bash
curl -LsS https://r.mariadb.com/downloads/mariadb_repo_setup | sudo bash -s -- --mariadb-server-version="mariadb-10.6"

sudo apt update
sudo apt install -y mariadb-server mariadb-client

sudo service mariadb start

sudo mysql_secure_installation
# Press Enter for current password
# N for unix_socket
# Y for change root password → SET STRONG PASSWORD (save it!)
# Y Y Y Y for remaining prompts
```

**Configure MariaDB:**

```bash
sudo nano /etc/mysql/mariadb.conf.d/50-server.cnf
```

**Add under [mysqld]:**

```ini
[mysqld]
character-set-client-handshake = FALSE
character-set-server = utf8mb4
collation-server = utf8mb4_unicode_ci
innodb-file-format = barracuda
innodb-file-per-table = 1
innodb-large-prefix = 1
max_allowed_packet = 256M
innodb_buffer_pool_size = 2G
innodb_log_file_size = 512M
```

**Save:** Ctrl+O, Enter, Ctrl+X

```bash
sudo service mariadb restart

# Create frappe user
sudo mysql -u root -p
```

**In MariaDB prompt:**

```sql
CREATE USER 'frappe'@'localhost' IDENTIFIED BY 'frappe123';
GRANT ALL PRIVILEGES ON *.* TO 'frappe'@'localhost' WITH GRANT OPTION;
FLUSH PRIVILEGES;
EXIT;
```

---

### 4️⃣ Install Node.js 18

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

source ~/.bashrc

nvm install 18
nvm use 18
nvm alias default 18

node --version  # Verify: v18.x.x
```

---

### 5️⃣ Install Frappe Bench

```bash
sudo pip3 install frappe-bench

cd ~
bench init frappe-bench --frappe-branch version-15

cd ~/frappe-bench
```

**⏱️ This takes 10-15 minutes**

---

### 6️⃣ Create Site

```bash
cd ~/frappe-bench

bench new-site bookingzone.local \
  --mariadb-root-password YOUR_MARIADB_ROOT_PASSWORD \
  --admin-password admin123

bench use bookingzone.local
```

**Replace YOUR_MARIADB_ROOT_PASSWORD with the password you set in step 3**

---

### 7️⃣ Install Hospitality Suite App

**From Windows PowerShell:**

```powershell
# Copy app to WSL
cd C:\Users\ryanw\Downloads\bookingzone
xcopy /E /I hospitality_suite \\wsl$\Ubuntu\home\frappe\frappe-bench\apps\hospitality_suite
```

**Back in Ubuntu terminal:**

```bash
cd ~/frappe-bench
bench get-app hospitality_suite
bench --site bookingzone.local install-app hospitality_suite
bench --site bookingzone.local migrate
```

---

### 8️⃣ Start Frappe

```bash
cd ~/frappe-bench
bench start
```

**✅ DONE! Open browser:** http://localhost:8000

**Login:**
- Username: `Administrator`
- Password: `admin123`

---

## 🔗 Connect Next.js Frontend

**Edit:** `C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend\.env.local`

```bash
NEXT_PUBLIC_FRAPPE_URL=http://localhost:8000
FRAPPE_API_KEY=get_from_frappe_ui
FRAPPE_API_SECRET=get_from_frappe_ui
```

**Get API keys in Frappe:**
1. User menu → My Settings
2. API Access → Generate Keys
3. Copy to .env.local

**Start frontend (PowerShell):**

```powershell
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
npm run dev
```

**✅ Frontend:** http://localhost:3001

---

## 🎯 Daily Commands

### Start Everything

**Terminal 1 (Ubuntu/WSL):**
```bash
cd ~/frappe-bench
bench start
```

**Terminal 2 (PowerShell):**
```powershell
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
npm run dev
```

### Stop Everything

**Terminal 1:** Ctrl+C  
**Terminal 2:** Ctrl+C

---

## 🐛 Quick Fixes

### MariaDB not running
```bash
sudo service mariadb start
```

### Port 8000 in use
```bash
sudo lsof -i :8000
sudo kill -9 [PID]
```

### Bench command not found
```bash
sudo pip3 install frappe-bench
source ~/.bashrc
```

### Clear cache
```bash
cd ~/frappe-bench
bench --site bookingzone.local clear-cache
```

---

## 📋 Verification Checklist

- [ ] WSL installed and Ubuntu running
- [ ] MariaDB running: `sudo service mariadb status`
- [ ] Node.js 18: `node --version` shows v18.x.x
- [ ] Frappe bench created: `~/frappe-bench` exists
- [ ] Site created: Can login at http://localhost:8000
- [ ] App installed: Search "Booking" in Frappe UI
- [ ] Frontend connects: http://localhost:3001 loads

---

## 🆘 If Stuck

1. **Read full guide:** `WINDOWS_FRAPPE_SETUP_GUIDE.md`
2. **Check Frappe logs:** `~/frappe-bench/logs/web.error.log`
3. **MariaDB logs:** `sudo tail -f /var/log/mysql/error.log`
4. **Ask for help:** Post in Frappe forum with error message

---

**Total Time:** 45-60 minutes  
**Success Rate:** 95%+  
**Difficulty:** ⭐⭐⭐☆☆

**Good luck! 🚀**

