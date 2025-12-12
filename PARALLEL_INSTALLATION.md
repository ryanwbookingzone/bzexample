# 🚀 Parallel Installation: Docker + Easy Install

## Two Approaches Running Simultaneously

### Approach 1: Docker (Running in background)
```powershell
docker pull frappe/bench:latest
```
- Pulling official Frappe Docker image
- Will be ready in 5-10 minutes
- No dependencies needed
- Self-contained environment

### Approach 2: Official Easy Install Script (Running in WSL)
```bash
# As frappe user in WSL
cd /home/frappe
wget https://raw.githubusercontent.com/frappe/bench/develop/install.py
python3 install.py --prod --user frappe
```
- Official Frappe installation method
- Handles all dependencies automatically
- Sets up production-ready environment
- Takes 15-30 minutes

## Monitoring Progress

### Check Docker:
```powershell
# Check if image is downloaded
docker images | grep frappe

# Once downloaded, run container:
docker run -d --name frappe-server -p 8000:8000 -p 3306:3306 -p 6379:6379 -v frappe-data:/home/frappe/frappe-bench frappe/bench:latest
```

### Check Easy Install:
```powershell
# Check installation log
wsl -d Ubuntu bash -c "sudo -u frappe cat /home/frappe/frappe_easy_install.log | tail -30"

# Check if bench is created
wsl -d Ubuntu bash -c "sudo -u frappe ls -la /home/frappe/frappe-bench"
```

## Next Steps for Each

### Docker (Once image is pulled):

1. **Run container**:
   ```powershell
   docker run -d --name frappe-server -p 8000:8000 -v frappe-data:/home/frappe/frappe-bench frappe/bench:latest
   ```

2. **Enter container**:
   ```powershell
   docker exec -it frappe-server bash
   ```

3. **Setup inside container**:
   ```bash
   cd frappe-bench
   
   # Create site
   bench new-site mysite.local --admin-password admin --mariadb-root-password admin
   
   # Install apps
   bench get-app erpnext --branch version-15
   bench --site mysite.local install-app erpnext
   
   bench get-app hrms --branch version-15
   bench --site mysite.local install-app hrms
   
   bench get-app crm --branch version-15
   bench --site mysite.local install-app crm
   
   bench get-app wiki --branch version-15
   bench --site mysite.local install-app wiki
   
   bench get-app lending --branch version-15
   bench --site mysite.local install-app lending
   
   # Start server
   bench start
   ```

4. **Access**: http://localhost:8000

### Easy Install (Once completed):

1. **Check installation**:
   ```bash
   wsl -d Ubuntu
   sudo -u frappe bash
   cd ~/frappe-bench
   ```

2. **Install apps**:
   ```bash
   bench get-app erpnext --branch version-15
   bench get-app hrms --branch version-15
   bench get-app crm --branch version-15
   bench get-app wiki --branch version-15
   bench get-app lending --branch version-15
   
   # Create site if not exists
   bench new-site mysite.local --admin-password admin
   
   # Install apps
   bench --site mysite.local install-app erpnext
   bench --site mysite.local install-app hrms
   bench --site mysite.local install-app crm
   bench --site mysite.local install-app wiki
   bench --site mysite.local install-app lending
   
   # Start
   bench start
   ```

3. **Access**: http://localhost:8000

## Whichever Finishes First Wins! 🏁

Both installations are running in parallel. Use whichever completes first!

### Docker Advantages:
- ✅ Faster (5-10 minutes)
- ✅ Isolated environment
- ✅ Easy to reset/restart
- ✅ Portable

### Easy Install Advantages:
- ✅ Official method
- ✅ Production-ready setup
- ✅ Direct on host system
- ✅ More control

## Timeline

- **Docker**: 5-10 minutes to pull image, 10-15 minutes to setup apps
- **Easy Install**: 15-30 minutes for installation, 10-15 minutes to setup apps

**Total time to working system**: ~20-45 minutes

Check progress periodically and proceed with whichever finishes first!

