# 🚀 **DEPLOYMENT GUIDE**
## Universal Venue Platform - Production Deployment

**Last Updated:** November 18, 2025  
**Estimated Time:** 15-30 minutes  
**Difficulty:** Easy 🟢

---

## 📋 **PREREQUISITES**

### **Required Software:**
- ✅ Node.js 18+ ([nodejs.org](https://nodejs.org))
- ✅ Python 3.10+ ([python.org](https://python.org))
- ✅ MariaDB 10.6+ ([mariadb.org](https://mariadb.org))
- ✅ Redis 6+ ([redis.io](https://redis.io))
- ✅ Git ([git-scm.com](https://git-scm.com))

### **For Frappe/ERPNext:**
- ✅ Frappe Bench CLI
- ✅ wkhtmltopdf (for PDFs)
- ✅ Nginx (for production)
- ✅ Supervisor (for process management)

---

## 🏗️ **DEPLOYMENT OPTIONS**

Choose your deployment strategy:

### **Option 1: Local Development (Fastest)**
- Best for: Testing, demos, development
- Time: 5 minutes
- Difficulty: 🟢 Easy

### **Option 2: Single Server Production**
- Best for: Small-medium venues (1-10 properties)
- Time: 20 minutes
- Difficulty: 🟡 Medium

### **Option 3: Multi-Server Production**
- Best for: Enterprise (10+ properties)
- Time: 60 minutes
- Difficulty: 🔴 Advanced

---

## 🚀 **OPTION 1: LOCAL DEVELOPMENT DEPLOYMENT**

Perfect for testing and demos!

### **Step 1: Start Frappe Backend**

```bash
# Navigate to Frappe bench directory
cd /path/to/frappe-bench

# Create new site (if not exists)
bench new-site bookingzone.local --db-name bookingzone --mariadb-root-password [password]

# Install ERPNext (if needed)
bench --site bookingzone.local install-app erpnext

# Install Hotel app
cd apps
git clone [your-repo]/hotel.git
cd ..
bench --site bookingzone.local install-app hotel

# Start development server
bench start
```

**Frappe will run on:** http://localhost:8000

### **Step 2: Import Demo Data**

```bash
# Open Frappe console
bench --site bookingzone.local console

# Run this in the console:
import frappe
import os

# Import dummy data
sql_file = frappe.get_app_path('hotel', 'fixtures', 'comprehensive_venue_dummy_data.sql')
with open(sql_file, 'r') as f:
    queries = f.read().split(';')
    for query in queries:
        if query.strip():
            frappe.db.sql(query)

frappe.db.commit()
print("✅ Demo data imported successfully!")
exit()
```

### **Step 3: Create Venue Configuration**

```bash
# Open Frappe console again
bench --site bookingzone.local console

# Create default hotel configuration
import frappe

config = frappe.get_doc({
    "doctype": "Venue Configuration",
    "venue_type": "Hotel",
    "unit_label": "Room",
    "unit_label_plural": "Rooms",
    "guest_label": "Guest",
    "reservation_label": "Reservation",
    "check_in_label": "Check-In",
    "check_out_label": "Check-Out",
    "folio_label": "Guest Folio",
    "enable_housekeeping": 1,
    "housekeeping_label": "Housekeeping"
})
config.insert()
frappe.db.commit()
print(f"✅ Venue configuration created: {config.name}")
exit()
```

### **Step 4: Start Next.js Frontend**

```bash
# Open new terminal
cd hospitality_suite/erp-frontend

# Install dependencies (first time only)
npm install

# Create environment file
cat > .env.local << 'EOF'
# Frappe Backend
NEXT_PUBLIC_FRAPPE_URL=http://localhost:8000
NEXT_PUBLIC_FRAPPE_SITE=bookingzone.local

# Frappe API Credentials
FRAPPE_API_KEY=your_api_key_here
FRAPPE_API_SECRET=your_api_secret_here

# Site Configuration
NEXT_PUBLIC_SITE_NAME=Universal Venue Platform
NEXT_PUBLIC_VENUE_TYPE=Hotel
EOF

# Start development server
npm run dev
```

**Frontend will run on:** http://localhost:3000

### **Step 5: Generate API Keys**

1. Open Frappe: http://localhost:8000
2. Login with Administrator account
3. Go to: User → Administrator → API Access
4. Click "Generate Keys"
5. Copy API Key and Secret
6. Update `.env.local` file with real keys

### **Step 6: Test Everything!**

✅ **Frontend:** http://localhost:3000  
✅ **Backend:** http://localhost:8000  
✅ **Check-In:** http://localhost:3000/frontdesk/checkin  
✅ **Room Grid:** http://localhost:3000/frontdesk/rooms  
✅ **POS:** http://localhost:3000/pos  
✅ **Housekeeping:** http://localhost:3000/housekeeping  

**Try this:**
1. Go to POS
2. Add items
3. Click "Charge to Room"
4. Enter "301" (John Smith's room from demo data)
5. Complete charge
6. Check folio at `/frontdesk/folios`
7. ✅ IT WORKS!

---

## 🏢 **OPTION 2: SINGLE SERVER PRODUCTION**

For production deployments!

### **Server Requirements:**
- **CPU:** 2+ cores
- **RAM:** 4GB+ (8GB recommended)
- **Storage:** 20GB+ SSD
- **OS:** Ubuntu 20.04/22.04 LTS
- **Network:** Static IP + Domain name

### **Step 1: Server Setup**

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install dependencies
sudo apt install -y git python3-dev python3-pip python3-venv \
    redis-server mariadb-server nginx supervisor \
    curl build-essential libssl-dev libffi-dev \
    libmysqlclient-dev

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install wkhtmltopdf
sudo apt install -y wkhtmltopdf

# Secure MariaDB
sudo mysql_secure_installation
```

### **Step 2: Install Frappe Bench**

```bash
# Install Frappe Bench
sudo pip3 install frappe-bench

# Initialize bench
bench init frappe-bench --frappe-branch version-14
cd frappe-bench

# Create production config
bench setup production [your-domain.com]
```

### **Step 3: Create Site & Install Apps**

```bash
# Create new site
bench new-site bookingzone.com --db-name bookingzone_prod \
    --mariadb-root-password [secure-password] \
    --admin-password [admin-password]

# Set as default site
bench use bookingzone.com

# Install apps
bench get-app erpnext --branch version-14
bench get-app payments
bench get-app hotel [your-repo-url]

bench --site bookingzone.com install-app erpnext
bench --site bookingzone.com install-app payments
bench --site bookingzone.com install-app hotel

# Migrate database
bench --site bookingzone.com migrate
```

### **Step 4: Configure SSL (Let's Encrypt)**

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate
sudo bench setup lets-encrypt bookingzone.com

# Auto-renewal is configured automatically
```

### **Step 5: Deploy Frontend**

```bash
# Clone frontend
cd /opt
sudo git clone [your-repo] bookingzone-frontend
cd bookingzone-frontend/hospitality_suite/erp-frontend

# Install dependencies
sudo npm install

# Create production environment
sudo cat > .env.production << 'EOF'
NEXT_PUBLIC_FRAPPE_URL=https://bookingzone.com
NEXT_PUBLIC_FRAPPE_SITE=bookingzone.com
FRAPPE_API_KEY=[your-api-key]
FRAPPE_API_SECRET=[your-api-secret]
NEXT_PUBLIC_SITE_NAME=Universal Venue Platform
NEXT_PUBLIC_VENUE_TYPE=Hotel
EOF

# Build for production
sudo npm run build

# Install PM2 for process management
sudo npm install -g pm2

# Start application
pm2 start npm --name "venue-frontend" -- start
pm2 startup
pm2 save
```

### **Step 6: Configure Nginx Reverse Proxy**

```bash
# Create frontend config
sudo nano /etc/nginx/sites-available/frontend.bookingzone.com
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name frontend.bookingzone.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/frontend.bookingzone.com \
    /etc/nginx/sites-enabled/

# Get SSL for frontend
sudo certbot --nginx -d frontend.bookingzone.com

# Test and reload
sudo nginx -t
sudo systemctl reload nginx
```

### **Step 7: Import Production Data**

```bash
cd ~/frappe-bench
bench --site bookingzone.com console

# Import demo data (optional)
import frappe
sql_file = frappe.get_app_path('hotel', 'fixtures', 'comprehensive_venue_dummy_data.sql')
with open(sql_file, 'r') as f:
    for query in f.read().split(';'):
        if query.strip():
            frappe.db.sql(query)
frappe.db.commit()
exit()
```

### **Step 8: Configure Backups**

```bash
# Setup automated backups
bench --site bookingzone.com backup --with-files

# Add to crontab (daily backups at 2 AM)
crontab -e

# Add this line:
0 2 * * * cd ~/frappe-bench && /usr/local/bin/bench --site bookingzone.com backup --with-files >> /var/log/frappe-backup.log 2>&1
```

### **Step 9: Production Checklist**

- ✅ SSL certificates installed
- ✅ Firewall configured (ufw)
- ✅ Backups automated
- ✅ Monitoring setup (optional: Prometheus, Grafana)
- ✅ DNS records configured
- ✅ Email configured (for receipts)
- ✅ Payment gateway integrated (for checkout)
- ✅ API keys secured (not in git!)
- ✅ Admin password strong
- ✅ Database password strong

---

## 🌐 **OPTION 3: MULTI-SERVER PRODUCTION**

For enterprise deployments with high availability!

### **Architecture:**

```
                   ┌─────────────────┐
                   │  Load Balancer  │
                   │   (Nginx/HAProxy)│
                   └────────┬────────┘
                            │
           ┌────────────────┼────────────────┐
           │                                  │
    ┌──────▼──────┐                  ┌───────▼──────┐
    │  Frontend 1 │                  │  Frontend 2  │
    │  (Next.js)  │                  │  (Next.js)   │
    └──────┬──────┘                  └───────┬──────┘
           │                                  │
           └────────────────┬─────────────────┘
                            │
                   ┌────────▼────────┐
                   │  Backend Pool   │
                   │   (Frappe)      │
                   └────────┬────────┘
                            │
           ┌────────────────┼────────────────┐
           │                │                │
    ┌──────▼──────┐  ┌──────▼──────┐  ┌─────▼──────┐
    │  MariaDB    │  │   Redis     │  │  S3/Minio  │
    │  (Primary)  │  │   (Cache)   │  │  (Files)   │
    └─────────────┘  └─────────────┘  └────────────┘
```

### **Server Specifications:**

| Component | Count | CPU | RAM | Storage | Purpose |
|-----------|-------|-----|-----|---------|---------|
| Load Balancer | 1 | 2 | 2GB | 20GB | Traffic distribution |
| Frontend | 2+ | 2 | 4GB | 50GB | Next.js app servers |
| Backend | 2+ | 4 | 8GB | 100GB | Frappe app servers |
| Database | 1 | 8 | 16GB | 500GB SSD | MariaDB primary |
| Redis | 1 | 2 | 4GB | 50GB | Cache & queue |
| Storage | 1 | 2 | 4GB | 1TB+ | File storage |

### **Benefits:**
- ✅ 99.9%+ uptime
- ✅ Horizontal scaling
- ✅ Load distribution
- ✅ Disaster recovery
- ✅ Geographic distribution

**Contact:** For enterprise deployment assistance, we recommend consulting with a Frappe partner or DevOps specialist.

---

## 🔧 **ENVIRONMENT VARIABLES**

### **Frontend (.env.local / .env.production)**

```bash
# Frappe Backend URL
NEXT_PUBLIC_FRAPPE_URL=http://localhost:8000
NEXT_PUBLIC_FRAPPE_SITE=bookingzone.local

# API Authentication
FRAPPE_API_KEY=your_api_key_here
FRAPPE_API_SECRET=your_api_secret_here

# Site Configuration
NEXT_PUBLIC_SITE_NAME=Universal Venue Platform
NEXT_PUBLIC_VENUE_TYPE=Hotel

# Optional: Feature Flags
NEXT_PUBLIC_ENABLE_PAYMENTS=true
NEXT_PUBLIC_ENABLE_HOUSEKEEPING=true
NEXT_PUBLIC_ENABLE_GAMECARD=true

# Optional: Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### **Backend (Frappe site_config.json)**

```json
{
  "db_name": "bookingzone",
  "db_password": "[secure-password]",
  "enable_scheduler": 1,
  "mail_server": "smtp.gmail.com",
  "mail_port": 587,
  "use_ssl": 1,
  "mail_login": "notifications@bookingzone.com",
  "mail_password": "[email-password]",
  "auto_email_id": "notifications@bookingzone.com",
  "always_use_account_email_id_as_sender": 0,
  "socketio_port": 9000
}
```

---

## 🧪 **TESTING DEPLOYMENT**

### **Automated Tests**

```bash
# Backend tests
cd ~/frappe-bench
bench --site bookingzone.local run-tests --app hotel

# Frontend tests
cd hospitality_suite/erp-frontend
npm test
```

### **Manual Testing Checklist**

- [ ] Frontend loads successfully
- [ ] Backend API accessible
- [ ] WebSocket connection works
- [ ] Login/logout works
- [ ] Check-in workflow completes
- [ ] Room charging works
- [ ] Folio displays correctly
- [ ] Checkout processes payments
- [ ] Receipt generation works
- [ ] Housekeeping updates
- [ ] Mobile interface responsive
- [ ] Email notifications sent

### **Load Testing**

```bash
# Install Apache Bench
sudo apt install apache2-utils

# Test frontend (100 requests, 10 concurrent)
ab -n 100 -c 10 http://localhost:3000/

# Test API endpoint
ab -n 100 -c 10 -H "Authorization: token [key]:[secret]" \
    http://localhost:8000/api/resource/Hotel%20Room
```

---

## 🚨 **TROUBLESHOOTING**

### **Issue: Frappe not starting**
```bash
# Check logs
bench --site bookingzone.local console
bench --site bookingzone.local --verbose run

# Common fixes
bench restart
sudo service redis-server restart
sudo service mariadb restart
```

### **Issue: Frontend can't connect to backend**
```bash
# Check CORS settings in Frappe
# Add to site_config.json:
{
  "allow_cors": "*",
  "cors_allow_credentials": true
}

# Restart Frappe
bench restart
```

### **Issue: Database connection fails**
```bash
# Check MariaDB is running
sudo systemctl status mariadb

# Check credentials
mysql -u root -p
SHOW DATABASES;
```

### **Issue: API authentication fails**
```bash
# Regenerate API keys
bench --site bookingzone.local console

import frappe
user = frappe.get_doc('User', 'Administrator')
api_secret = frappe.generate_hash(length=15)
user.api_key = frappe.generate_hash(length=15)
user.api_secret = api_secret
user.save()
print(f"API Key: {user.api_key}")
print(f"API Secret: {api_secret}")
```

### **Issue: Slow performance**
```bash
# Enable query optimization
bench --site bookingzone.local mariadb
ANALYZE TABLE `tabGuest Folio`;
ANALYZE TABLE `tabHotel Room`;
ANALYZE TABLE `tabHotel Reservation`;

# Clear cache
bench --site bookingzone.local clear-cache
bench --site bookingzone.local clear-website-cache
```

---

## 📊 **MONITORING**

### **System Health Dashboard**

```bash
# Install monitoring tools
sudo apt install -y htop iotop nethogs

# Monitor in real-time
htop          # CPU & RAM
iotop         # Disk I/O
nethogs       # Network
```

### **Application Logs**

```bash
# Frappe logs
tail -f ~/frappe-bench/logs/web.error.log
tail -f ~/frappe-bench/logs/worker.error.log

# Frontend logs (PM2)
pm2 logs venue-frontend

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### **Database Monitoring**

```bash
# Check database size
mysql -u root -p -e "
  SELECT table_schema AS 'Database',
         ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'Size (MB)'
  FROM information_schema.tables
  WHERE table_schema = 'bookingzone'
  GROUP BY table_schema;
"

# Show slow queries
mysql -u root -p -e "SHOW FULL PROCESSLIST;"
```

---

## 🔐 **SECURITY CHECKLIST**

- [ ] Firewall configured (ufw enable)
- [ ] SSH key-based authentication only
- [ ] Strong passwords (20+ characters)
- [ ] SSL certificates installed
- [ ] Database not exposed publicly
- [ ] Redis password protected
- [ ] API keys rotated regularly
- [ ] Backups encrypted
- [ ] Log files monitored
- [ ] Security updates automated

---

## 📈 **SCALING GUIDE**

### **When to scale:**

| Metric | Threshold | Action |
|--------|-----------|--------|
| CPU Usage | >80% sustained | Add app servers |
| RAM Usage | >85% | Increase RAM or add servers |
| DB Connections | >75% of max | Optimize queries or scale DB |
| Response Time | >2 seconds | Add caching or scale |
| Concurrent Users | >100 | Add frontend servers |

### **Scaling Steps:**

**Vertical Scaling (Easier):**
1. Increase server CPU/RAM
2. Upgrade database tier
3. Add Redis cache layers

**Horizontal Scaling (Better):**
1. Add more app servers
2. Setup load balancer
3. Database replication
4. CDN for static assets

---

## 🎉 **DEPLOYMENT COMPLETE!**

### **You now have:**
✅ Production-ready platform  
✅ Secure SSL setup  
✅ Automated backups  
✅ Monitoring configured  
✅ High availability (if multi-server)  
✅ Scalable architecture  

### **Next Steps:**
1. Import your real data
2. Configure payment gateways
3. Setup email notifications
4. Train your staff
5. Go live!
6. **Start making money!** 💰

---

## 📞 **SUPPORT**

### **Documentation:**
- 🌎 System Architecture: `ARCHITECTURE.md`
- 🎊 Build Summary: `🎊_COMPLETE_FINAL_BUILD_SUMMARY.md`
- 🏨 Technical Specs: `🏨_HOTEL_OPERATIONS_TECHNICAL_SPECS.md`

### **Common Commands:**
```bash
# Restart everything
bench restart

# Update apps
bench update --reset

# Backup
bench --site [site] backup --with-files

# Restore
bench --site [site] restore [backup-file]

# Console access
bench --site [site] console

# Database access
bench --site [site] mariadb
```

---

**Deployed with confidence. Running with precision. Scaling with ease.**

**November 18, 2025** 🚀

**Now go launch your empire!** 👑

