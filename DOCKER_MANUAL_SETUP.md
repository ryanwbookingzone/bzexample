# 🐳 Frappe Docker - Manual Setup Commands

## Current Status

- ✅ Docker container RUNNING (frappe-server)
- ✅ Bench CLI installed (v5.27.0)
- ✅ Python 3.11.6, Node.js 20.19.2
- ⏳ Bench init running in background

## Option 1: Monitor Current Installation

Check progress (run every 2-3 minutes):

```powershell
# Check if apps directory appears
docker exec frappe-server bash -c "ls -la /home/frappe/frappe-bench/apps 2>/dev/null || echo 'Still initializing...'"

# View live logs
docker logs -f frappe-server

# Check running processes
docker exec frappe-server bash -c "ps aux | grep -E '(bench|python|git|npm)' | grep -v grep"
```

## Option 2: Interactive Manual Setup (RECOMMENDED)

If automatic setup isn't working, do it manually:

```powershell
# 1. Enter the container
docker exec -it frappe-server bash

# 2. Inside container, run these commands:
cd /home/frappe

# 3. Initialize bench (takes 5-10 mins)
bench init frappe-bench --python python3 --frappe-branch version-15 --verbose

# 4. Enter bench directory
cd frappe-bench

# 5. Download all apps (takes 5-10 mins total)
bench get-app erpnext --branch version-15
bench get-app hrms --branch version-15
bench get-app crm --branch version-15
bench get-app wiki --branch version-15
bench get-app lending --branch version-15

# 6. Create site (takes 2-3 mins)
bench new-site hospitality-one.local \
  --admin-password admin \
  --mariadb-root-password admin \
  --no-mariadb-socket

# 7. Install apps (takes 10-15 mins total)
bench --site hospitality-one.local install-app erpnext
bench --site hospitality-one.local install-app hrms
bench --site hospitality-one.local install-app crm
bench --site hospitality-one.local install-app wiki
bench --site hospitality-one.local install-app lending

# 8. Start server
bench start
```

## Option 3: Quick One-Liner Setup

```powershell
docker exec -it frappe-server bash -c @"
cd /home/frappe && \
bench init frappe-bench --python python3 --frappe-branch version-15 && \
cd frappe-bench && \
bench get-app erpnext --branch version-15 && \
bench get-app hrms --branch version-15 && \
bench get-app crm --branch version-15 && \
bench get-app wiki --branch version-15 && \
bench get-app lending --branch version-15 && \
bench new-site hospitality-one.local --admin-password admin --mariadb-root-password admin --no-mariadb-socket && \
bench --site hospitality-one.local install-app erpnext && \
bench --site hospitality-one.local install-app hrms && \
bench --site hospitality-one.local install-app crm && \
bench --site hospitality-one.local install-app wiki && \
bench --site hospitality-one.local install-app lending && \
bench start
"@
```

## Access After Setup

- **URL**: http://localhost:8000
- **Username**: Administrator
- **Password**: admin

## Troubleshooting

### If bench init fails:

```bash
# Check Python
python3 --version  # Should be 3.11+

# Check Node.js
node --version  # Should be 18+

# Check git
git --version

# Try with verbose mode
bench init frappe-bench --python python3 --frappe-branch version-15 --verbose
```

### If MariaDB issues:

```bash
# Check MariaDB service
service mariadb status
service mariadb start

# Or skip MariaDB checks
bench init frappe-bench --python python3 --frappe-branch version-15 --skip-redis-config-generation
```

### If installation hangs:

1. Open new PowerShell window
2. Run: `docker exec -it frappe-server bash`
3. Check: `top` or `htop` to see what's running
4. Monitor: `tail -f /home/frappe/.bench/logs/bench.log`

## Total Time Estimate

- Bench init: 5-10 minutes
- Get apps (5 apps): 5-10 minutes
- Create site: 2-3 minutes
- Install apps (5 apps): 10-15 minutes

**Total: 25-40 minutes**

## Success Indicators

You'll know it's working when you see:

1. `/home/frappe/frappe-bench/apps/` contains folders: frappe, erpnext, hrms, crm, wiki, lending
2. `/home/frappe/frappe-bench/sites/hospitality-one.local/` exists
3. `bench version` shows Frappe version 15.x
4. `bench start` launches without errors
5. http://localhost:8000 shows the Frappe login page

