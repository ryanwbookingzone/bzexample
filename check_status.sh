#!/bin/bash
# Quick status check script

cd /mnt/c/Users/ryanw/Downloads/bookingzone 2>/dev/null || cd ~/bookingzone

echo "🔍 Frappe Installation Status Check"
echo "===================================="
echo ""

# Check bench directory
if [ -d "frappe-bench" ]; then
    echo "✅ Frappe Bench: EXISTS"
    echo ""
    
    # Check apps
    if [ -d "frappe-bench/apps" ]; then
        APP_COUNT=$(ls -d frappe-bench/apps/* 2>/dev/null | wc -l)
        echo "📦 Apps installed: $APP_COUNT"
        if [ $APP_COUNT -gt 0 ]; then
            echo "   Installed apps:"
            ls -d frappe-bench/apps/* 2>/dev/null | xargs -n1 basename | sed 's/^/   - /'
        fi
    fi
    echo ""
    
    # Check site
    if [ -d "frappe-bench/sites" ]; then
        SITE_COUNT=$(ls -d frappe-bench/sites/* 2>/dev/null | wc -l)
        echo "🌐 Sites created: $SITE_COUNT"
        if [ $SITE_COUNT -gt 0 ]; then
            ls -d frappe-bench/sites/* 2>/dev/null | xargs -n1 basename | sed 's/^/   - /'
        fi
    fi
    echo ""
    
    # Check size
    SIZE=$(du -sh frappe-bench 2>/dev/null | cut -f1)
    echo "💾 Bench size: $SIZE"
    
else
    echo "⏳ Frappe Bench: NOT CREATED YET"
    echo "   Installation may still be running in background"
    echo "   Or may need to be restarted"
fi

echo ""
echo "💡 To check running processes:"
echo "   wsl -d Ubuntu bash -c 'ps aux | grep bench'"

