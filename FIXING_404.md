# Fixing 404 Error

## Issue Found

The Docker image has ERPNext installed but **no site was created yet**.

## What's Happening Now

Creating a new site called "frontend" with ERPNext installed:

```bash
bench new-site frontend --admin-password admin --install-app erpnext
```

This takes 2-3 minutes.

## Once Complete

Access at: http://localhost:8080
Login: Administrator / admin

## Progress

Check progress with:
```powershell
docker logs -f erpnext-ready
```

You should see:
- Creating database
- Installing Frappe
- Installing ERPNext
- Site creation complete

## Monitor

The site creation is running in the background. 

Wait 2-3 minutes, then refresh http://localhost:8080

