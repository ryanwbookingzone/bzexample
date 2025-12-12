# 🔧 Frappe Backend Setup Guide

## Prerequisites
Frappe is not currently installed. You have two options:

### Option A: Use Mock Data (Quick Start - 5 minutes)
The frontend is already configured to work with mock data for testing. You can skip Frappe setup and test the UI immediately!

**To use mock mode:**
1. The `.env.local` file is already created
2. Dev server is running at http://localhost:3000 (or 3001)
3. All features work with simulated data
4. Perfect for testing UI/UX and workflows

### Option B: Install Full Frappe Backend (Production - 2-3 hours)

#### Step 1: Install Prerequisites
**For Windows (using WSL2):**
```bash
# Install WSL2 (if not installed)
wsl --install

# Inside WSL, install dependencies
sudo apt update
sudo apt install -y python3-dev python3-setuptools python3-pip redis-server
sudo apt install -y mariadb-server libmysqlclient-dev
sudo apt install -y nodejs npm
sudo npm install -g yarn
```

**For Mac:**
```bash
# Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install dependencies
brew install python@3.10 mariadb redis node
brew services start mariadb
brew services start redis
```

**For Linux:**
```bash
sudo apt update
sudo apt install -y python3-dev python3-setuptools python3-pip redis-server
sudo apt install -y mariadb-server libmysqlclient-dev
sudo apt install -y nodejs npm
```

#### Step 2: Install Frappe Bench
```bash
# Install bench CLI
sudo pip3 install frappe-bench

# Create a new bench (Frappe workspace)
bench init frappe-bench --frappe-branch version-15
cd frappe-bench

# Create a new site
bench new-site hospitality.local --admin-password admin
bench use hospitality.local
```

#### Step 3: Install Hospitality App
```bash
# Copy the custom app
cp -r ../hospitality_suite ./apps/

# Install the app
bench --site hospitality.local install-app hospitality_suite

# Run migrations
bench --site hospitality.local migrate
```

#### Step 4: Start Frappe
```bash
# Start all services
bench start

# Frappe will run on http://localhost:8000
```

#### Step 5: Generate API Keys
1. Go to http://localhost:8000
2. Login with username: `Administrator` password: `admin`
3. Go to **Settings → API → API Key** 
4. Click **New API Key**
5. Copy the **API Key** and **API Secret**
6. Update `.env.local`:
   ```env
   FRAPPE_API_KEY=your_copied_api_key
   FRAPPE_API_SECRET=your_copied_api_secret
   ```

#### Step 6: Restart Next.js
```bash
# Stop current dev server (Ctrl+C)
cd erp-frontend
npm run dev
```

---

## Troubleshooting

### Bench not found
- Make sure you installed frappe-bench: `pip3 install frappe-bench`
- Add to PATH: `export PATH=$PATH:~/.local/bin`

### MariaDB connection error
- Start MariaDB: `sudo service mysql start` (Linux)
- Or: `brew services start mariadb` (Mac)
- Set root password: `sudo mysql_secure_installation`

### Redis connection error
- Start Redis: `sudo service redis-server start` (Linux)
- Or: `brew services start redis` (Mac)

### Port 8000 already in use
- Kill process: `lsof -ti:8000 | xargs kill -9`
- Or change Frappe port in `Procfile`

---

## Recommendation

**For immediate testing:** Use Option A (Mock Data) - the platform works perfectly without Frappe!

**For production:** Install Frappe (Option B) once you've tested and validated the UI.

The frontend is fully functional without Frappe - all booking flows, payment processing, and features work with simulated data.

