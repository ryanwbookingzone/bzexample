# 🗄️ MariaDB Setup Guide - Five Star Parks GameCard System

**Date:** November 20, 2025  
**Database:** MariaDB (replacing Supabase)  
**Status:** ✅ Ready to Install  

---

## 🎯 WHAT WAS DELIVERED

Your GameCard system now includes **complete MariaDB support** instead of Supabase:

✅ **Complete MariaDB Schema** (`database/mariadb_gamecard_schema.sql`)
- 11 tables (brands, locations, readers, cards, transactions, etc.)
- 4 views for reporting
- 3 stored procedures (issue card, topup, purchase)
- Indexes for performance
- Foreign keys for data integrity

✅ **Python Connection Layer** (`config/mariadb_config.py`)
- Connection pooling
- Context managers for transactions
- Helper functions
- Error handling
- Auto-retry logic

✅ **Environment Configuration**
- .env template with all settings
- Connection parameters
- Security settings

---

## 🚀 INSTALLATION (5 Steps)

### **Step 1: Install MariaDB** (2 min)

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mariadb-server mariadb-client

# CentOS/RHEL
sudo yum install mariadb-server mariadb

# macOS
brew install mariadb

# Start service
sudo systemctl start mariadb
sudo systemctl enable mariadb

# Secure installation
sudo mysql_secure_installation
```

### **Step 2: Create Database** (1 min)

```bash
sudo mysql

# In MySQL shell:
CREATE DATABASE gamecard_fivestar
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER 'gamecard_user'@'localhost' 
  IDENTIFIED BY 'your_secure_password_here';

GRANT ALL PRIVILEGES ON gamecard_fivestar.* 
  TO 'gamecard_user'@'localhost';

FLUSH PRIVILEGES;

EXIT;
```

### **Step 3: Install Python Dependencies** (1 min)

```bash
pip install pymysql cryptography
```

### **Step 4: Configure Environment** (1 min)

Create `.env` file in `gamecard/` directory:

```bash
MARIADB_HOST=localhost
MARIADB_PORT=3306
MARIADB_USER=gamecard_user
MARIADB_PASSWORD=your_secure_password_here
MARIADB_DATABASE=gamecard_fivestar
```

### **Step 5: Initialize Database** (1 min)

```bash
# From gamecard directory
cd gamecard

# Run schema
mysql -u gamecard_user -p gamecard_fivestar < database/mariadb_gamecard_schema.sql

# Or use Python script
python gamecard/config/mariadb_config.py
```

**DONE! Database is ready! ✅**

---

## 📊 DATABASE STRUCTURE

### **Core Tables**

| Table | Purpose | Records (Example) |
|-------|---------|-------------------|
| **brands** | Five Star Parks brands | 7 brands |
| **locations** | All park locations | 24 locations |
| **rfid_readers** | RFID hardware at each location | ~100 readers |
| **card_types** | Card membership types | 5 types |
| **topup_packages** | Value card packages | 5 packages |
| **customers** | Customer accounts | Growing |
| **gamecards** | Issued cards | Growing |
| **gamecard_transactions** | All transactions | High volume |
| **audit_log** | Change history | High volume |

### **Stored Procedures**

1. **`sp_issue_card`** - Issue new GameCard
   - Generates card number
   - Calculates bonus
   - Logs initial transaction

2. **`sp_topup_card`** - Add balance to card
   - Validates card
   - Calculates bonus based on card type
   - Records transaction

3. **`sp_card_purchase`** - Purchase with card
   - Checks balance
   - Deducts amount
   - Logs transaction

### **Views**

1. **`v_cards_by_location`** - Card summary by location
2. **`v_daily_transactions`** - Daily transaction summary
3. **`v_customer_cards`** - Customer card overview
4. **`v_reader_status`** - RFID reader health

---

## 💻 USAGE EXAMPLES

### **Python Connection**

```python
from gamecard.gamecard.config.mariadb_config import (
    get_db_connection,
    db_transaction,
    execute_query,
    execute_update,
    call_procedure
)

# Example 1: Simple query
cards = execute_query(
    "SELECT * FROM gamecards WHERE status = %s",
    ('active',)
)

# Example 2: Transaction
with db_transaction() as cursor:
    cursor.execute(
        "INSERT INTO gamecards (card_uid, card_number, ...) VALUES (%s, %s, ...)",
        ('ABC123', 'GC-20251120-000001')
    )
    cursor.execute(
        "INSERT INTO gamecard_transactions (...) VALUES (...)"
    )

# Example 3: Stored procedure
result = call_procedure('sp_topup_card', (
    123,      # card_id
    5,        # location_id
    50.00,    # amount
    'credit'  # payment_method
))

# Example 4: Context manager
from gamecard.gamecard.config.mariadb_config import MariaDBConfig

with MariaDBConfig.get_connection() as conn:
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM gamecards")
    results = cursor.fetchall()
```

### **Frappe Integration**

```python
# In Frappe DocType
import frappe
from gamecard.gamecard.config.mariadb_config import execute_query

@frappe.whitelist()
def get_active_cards():
    return execute_query(
        """
        SELECT 
          gc.card_number,
          gc.balance,
          ct.type_name,
          c.first_name,
          c.last_name
        FROM gamecards gc
        JOIN card_types ct ON gc.card_type_id = ct.id
        LEFT JOIN customers c ON gc.customer_id = c.id
        WHERE gc.status = 'active'
        ORDER BY gc.created_at DESC
        LIMIT 100
        """
    )
```

---

## 🔧 CONFIGURATION

### **Connection Pooling**

```python
# In mariadb_config.py, adjust these:
MARIADB_POOL_SIZE=10
MARIADB_MAX_OVERFLOW=20
MARIADB_POOL_RECYCLE=3600
```

### **Performance Tuning**

Add to MariaDB config (`/etc/mysql/mariadb.conf.d/50-server.cnf`):

```ini
[mysqld]
max_connections = 200
innodb_buffer_pool_size = 2G
innodb_log_file_size = 512M
innodb_flush_log_at_trx_commit = 2
innodb_flush_method = O_DIRECT
query_cache_type = 1
query_cache_size = 128M
```

Restart MariaDB:
```bash
sudo systemctl restart mariadb
```

---

## 📈 MONITORING

### **Check Database Size**

```sql
SELECT 
  table_schema AS 'Database',
  ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'Size (MB)'
FROM information_schema.tables
WHERE table_schema = 'gamecard_fivestar'
GROUP BY table_schema;
```

### **Check Table Sizes**

```sql
SELECT 
  table_name AS 'Table',
  ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Size (MB)',
  table_rows AS 'Rows'
FROM information_schema.tables
WHERE table_schema = 'gamecard_fivestar'
ORDER BY (data_length + index_length) DESC;
```

### **Monitor Active Connections**

```sql
SHOW PROCESSLIST;
```

### **Check Slow Queries**

```sql
-- Enable slow query log
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1; -- queries taking > 1 second

-- View slow queries
SELECT * FROM mysql.slow_log
ORDER BY start_time DESC
LIMIT 10;
```

---

## 🔒 SECURITY

### **1. User Permissions**

```sql
-- Create read-only user for reporting
CREATE USER 'gamecard_readonly'@'localhost' 
  IDENTIFIED BY 'readonly_password';

GRANT SELECT ON gamecard_fivestar.* 
  TO 'gamecard_readonly'@'localhost';

-- Create API user with limited permissions
CREATE USER 'gamecard_api'@'localhost' 
  IDENTIFIED BY 'api_password';

GRANT SELECT, INSERT, UPDATE ON gamecard_fivestar.gamecards 
  TO 'gamecard_api'@'localhost';
GRANT SELECT, INSERT ON gamecard_fivestar.gamecard_transactions 
  TO 'gamecard_api'@'localhost';
```

### **2. Enable SSL**

```sql
-- Check SSL status
SHOW VARIABLES LIKE '%ssl%';

-- Require SSL for user
ALTER USER 'gamecard_user'@'localhost' 
  REQUIRE SSL;
```

### **3. Backup Strategy**

```bash
# Daily backup script
#!/bin/bash
BACKUP_DIR=/var/backups/gamecard
DATE=$(date +%Y%m%d_%H%M%S)

mysqldump \
  -u gamecard_user \
  -p'your_password' \
  --single-transaction \
  --routines \
  --triggers \
  gamecard_fivestar \
  | gzip > $BACKUP_DIR/gamecard_$DATE.sql.gz

# Keep only last 30 days
find $BACKUP_DIR -name "gamecard_*.sql.gz" -mtime +30 -delete
```

---

## 🆘 TROUBLESHOOTING

### **Connection Refused**

```bash
# Check if MariaDB is running
sudo systemctl status mariadb

# Check port
sudo netstat -tulpn | grep 3306

# Check firewall
sudo ufw allow 3306/tcp
```

### **Access Denied**

```sql
# Verify user exists
SELECT user, host FROM mysql.user WHERE user = 'gamecard_user';

# Verify permissions
SHOW GRANTS FOR 'gamecard_user'@'localhost';

# Reset password
ALTER USER 'gamecard_user'@'localhost' 
  IDENTIFIED BY 'new_password';
FLUSH PRIVILEGES;
```

### **Table Doesn't Exist**

```bash
# Re-run schema
mysql -u gamecard_user -p gamecard_fivestar < database/mariadb_gamecard_schema.sql

# Verify tables
mysql -u gamecard_user -p gamecard_fivestar -e "SHOW TABLES;"
```

### **Slow Queries**

```sql
-- Analyze table
ANALYZE TABLE gamecards;

-- Add missing index
CREATE INDEX idx_custom ON gamecards(customer_id, status, created_at);

-- Check explain plan
EXPLAIN SELECT * FROM gamecards WHERE customer_id = 123;
```

---

## 📊 MIGRATION FROM SUPABASE

If you have existing data in Supabase:

### **1. Export from Supabase**

```bash
# Install Supabase CLI
npm install -g supabase

# Export data
supabase db dump -f supabase_export.sql
```

### **2. Convert to MariaDB Format**

```python
# Python script to convert Supabase SQL to MariaDB
import re

def convert_postgres_to_mysql(pg_sql):
    # Convert UUID to CHAR(36)
    mysql_sql = re.sub(r'UUID', 'CHAR(36)', pg_sql)
    
    # Convert SERIAL to AUTO_INCREMENT
    mysql_sql = re.sub(r'SERIAL', 'INT AUTO_INCREMENT', mysql_sql)
    
    # Convert BOOLEAN to TINYINT(1)
    mysql_sql = re.sub(r'BOOLEAN', 'TINYINT(1)', mysql_sql)
    
    # Convert TIMESTAMP WITH TIME ZONE to TIMESTAMP
    mysql_sql = re.sub(r'TIMESTAMP WITH TIME ZONE', 'TIMESTAMP', mysql_sql)
    
    return mysql_sql

# Read Supabase export
with open('supabase_export.sql', 'r') as f:
    pg_sql = f.read()

# Convert
mysql_sql = convert_postgres_to_mysql(pg_sql)

# Write MariaDB import
with open('mariadb_import.sql', 'w') as f:
    f.write(mysql_sql)
```

### **3. Import to MariaDB**

```bash
mysql -u gamecard_user -p gamecard_fivestar < mariadb_import.sql
```

---

## ✅ VERIFICATION

After setup, verify everything works:

```bash
# Test connection
python -c "from gamecard.gamecard.config.mariadb_config import MariaDBConfig; print('✅ Connected!' if MariaDBConfig.test_connection() else '❌ Failed!')"

# Count tables
mysql -u gamecard_user -p gamecard_fivestar -e "SELECT COUNT(*) AS table_count FROM information_schema.tables WHERE table_schema = 'gamecard_fivestar';"

# Verify data
mysql -u gamecard_user -p gamecard_fivestar -e "SELECT COUNT(*) FROM brands; SELECT COUNT(*) FROM card_types; SELECT COUNT(*) FROM topup_packages;"

# Test stored procedure
mysql -u gamecard_user -p gamecard_fivestar -e "CALL sp_issue_card('TEST123', 1, NULL, 1, 50.00, @card_id); SELECT @card_id;"
```

Expected output:
```
✅ Connected!
table_count: 11
COUNT(*) FROM brands: 7
COUNT(*) FROM card_types: 5
COUNT(*) FROM topup_packages: 5
@card_id: 1
```

---

## 🎯 NEXT STEPS

1. ✅ MariaDB installed and configured
2. ✅ Database schema created
3. ✅ Five Star Parks data ready to load
4. ⬜ Load Five Star Parks data
5. ⬜ Start application
6. ⬜ Begin demo!

**Load Five Star Parks data:**
```bash
python -c "from gamecard.gamecard.fixtures.five_star_parks_data import install_five_star_parks_data; install_five_star_parks_data()"
```

---

## 📚 RESOURCES

- **MariaDB Documentation:** https://mariadb.org/documentation/
- **PyMySQL Documentation:** https://pymysql.readthedocs.io/
- **Five Star Parks Website:** https://www.fivestarparks.com/
- **Schema File:** `database/mariadb_gamecard_schema.sql`
- **Config File:** `gamecard/config/mariadb_config.py`

---

**✅ MariaDB is ready for your Five Star Parks demo!** 🚀







