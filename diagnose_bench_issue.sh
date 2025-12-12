#!/bin/bash
# Diagnose why bench init might be stuck

echo "🔍 Diagnosing Bench Init Issue"
echo "================================"
echo ""

cd /mnt/c/Users/ryanw/Downloads/bookingzone

echo "1. Checking bench command:"
/usr/local/bin/bench --version
echo ""

echo "2. Checking if bench directory exists:"
if [ -d "frappe-bench" ]; then
    echo "   ✅ Bench directory exists"
    ls -la frappe-bench/ | head -5
else
    echo "   ❌ Bench directory does NOT exist"
fi
echo ""

echo "3. Checking running processes:"
ps aux | grep -E 'bench|python.*init' | grep -v grep || echo "   No bench processes running"
echo ""

echo "4. Checking prerequisites:"
echo "   Python: $(python3 --version 2>&1)"
echo "   Node: $(node --version 2>&1)"
echo "   Git: $(git --version 2>&1)"
echo "   MariaDB: $(mysql --version 2>&1 | head -1)"
echo ""

echo "5. Checking services:"
systemctl is-active mariadb 2>/dev/null || service mariadb status 2>/dev/null | head -1 || echo "   MariaDB status unknown"
systemctl is-active redis-server 2>/dev/null || service redis-server status 2>/dev/null | head -1 || echo "   Redis status unknown"
echo ""

echo "6. Checking disk space:"
df -h / | tail -1
echo ""

echo "7. Testing bench init with verbose output:"
echo "   Running: bench init frappe-bench-test --python python3 --frappe-branch version-15"
echo "   (This will show what happens)"
echo ""

# Try a test init to see what happens
timeout 30 /usr/local/bin/bench init frappe-bench-test --python python3 --frappe-branch version-15 2>&1 | head -50 || echo "   ⚠️ Command timed out or failed"

echo ""
echo "8. Checking for error messages:"
if [ -f "bench_init.log" ]; then
    echo "   Log file contents:"
    cat bench_init.log
else
    echo "   No log file found"
fi

