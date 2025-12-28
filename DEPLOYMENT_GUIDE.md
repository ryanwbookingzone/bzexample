# 🚀 BookingZone Hospitality Deployment Guide

## Complete Guide to Deploying to Frappe Cloud (bzone.v.erpnext.com)

---

## 📋 Pre-Deployment Checklist

- [ ] GitHub repository with bookingzone_hospitality app
- [ ] Frappe Cloud account access
- [ ] ERPNext site credentials
- [ ] API keys configured

---

## 🔧 Step 1: Prepare the App Repository

### 1.1 Initialize Git Repository

```bash
cd C:\Users\ryanw\Downloads\bookingzone\bookingzone_hospitality

# Initialize git
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: BookingZone Hospitality v1.0.0"
```

### 1.2 Push to GitHub

```bash
# Add remote (create repo on GitHub first)
git remote add origin https://github.com/YOUR_USERNAME/bookingzone_hospitality.git

# Push to main branch
git branch -M main
git push -u origin main
```

---

## ☁️ Step 2: Deploy to Frappe Cloud

### 2.1 Access Frappe Cloud

1. Go to: https://frappecloud.com/dashboard
2. Login with your credentials
3. Navigate to your bench (where bzone.v.erpnext.com is hosted)

### 2.2 Add Custom App

1. Click **"Apps"** in the left sidebar
2. Click **"Add App"** button
3. Select **"Add from GitHub"**
4. Enter repository details:
   - **Repository URL**: `https://github.com/YOUR_USERNAME/bookingzone_hospitality`
   - **Branch**: `main`
5. Click **"Add App"**

### 2.3 Install on Site

1. Go to **"Sites"** → **"bzone.v.erpnext.com"**
2. Click **"Install App"**
3. Select **"bookingzone_hospitality"**
4. Click **"Install"**

The system will:
- Clone the repository
- Install dependencies
- Run migrations
- Restart the site

---

## 🔄 Step 3: Post-Installation Configuration

### 3.1 Run Setup Wizard

After installation, navigate to your site and complete the setup:

```
https://bzone.v.erpnext.com
```

### 3.2 Create Required Roles

Navigate to **Setup → Role** and create:

1. **Game Card Manager**
   - Can manage game cards, view transactions, process refunds

2. **Front Desk Agent**
   - Can create reservations, check-in/out guests, issue game cards

3. **Entertainment Manager**
   - Can manage bookings, venues, schedules

4. **F&B Manager**
   - Can manage kitchen orders, table reservations

### 3.3 Configure BookingZone Settings

Navigate to **BookingZone Settings** (create if not exists):

```python
# Via Script
import frappe

settings = frappe.new_doc("BookingZone Settings")
settings.update({
    "company": "BookingZone Entertainment LLC",
    "default_currency": "USD",
    "tax_rate": 8.25,
    "loyalty_points_per_dollar": 1,
    "enable_game_cards": 1,
    "enable_auto_reload": 1,
    "default_game_card_expiry_days": 365
})
settings.insert()
```

---

## 📊 Step 4: Data Migration

### 4.1 Export Data from Local System

```python
# Export script (run locally)
import frappe
import json

def export_data():
    data = {
        "customers": frappe.get_all("Customer", fields=["*"]),
        "items": frappe.get_all("Item", fields=["*"]),
        "rooms": [],  # If you have existing room data
        "bookings": []  # If you have existing bookings
    }
    
    with open("bookingzone_export.json", "w") as f:
        json.dump(data, f, indent=2, default=str)
    
    return "Export complete"
```

### 4.2 Import to Frappe Cloud

Use the Data Import tool:
1. Go to **Setup → Data Import**
2. Select DocType (e.g., "Customer")
3. Upload CSV/Excel file
4. Map fields
5. Import

Or via API:

```python
import requests

ERPNEXT_URL = "https://bzone.v.erpnext.com"
API_KEY = "1361fca71dab116"
API_SECRET = "a5072ed7d0c86ca"

headers = {
    "Authorization": f"token {API_KEY}:{API_SECRET}",
    "Content-Type": "application/json"
}

# Create customer
customer_data = {
    "doctype": "Customer",
    "customer_name": "John Smith",
    "customer_type": "Individual",
    "customer_group": "Individual",
    "territory": "All Territories"
}

response = requests.post(
    f"{ERPNEXT_URL}/api/resource/Customer",
    headers=headers,
    json=customer_data
)

print(response.json())
```

---

## 🔗 Step 5: Integration Configuration

### 5.1 Configure API Access

Your credentials:
```
ERPNEXT_URL: https://bzone.v.erpnext.com
ERPNEXT_API_KEY: 1361fca71dab116
ERPNEXT_API_SECRET: a5072ed7d0c86ca
```

### 5.2 Test API Connection

```powershell
# PowerShell test
$headers = @{
    "Authorization" = "token 1361fca71dab116:a5072ed7d0c86ca"
}

Invoke-RestMethod -Uri "https://bzone.v.erpnext.com/api/method/frappe.client.get_list?doctype=Customer&limit_page_length=5" -Headers $headers
```

### 5.3 Frontend Forge Integration

Configure the Frontend Forge environment:

```env
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.ai
VITE_ERPNEXT_URL=https://bzone.v.erpnext.com
VITE_ERPNEXT_API_KEY=1361fca71dab116
VITE_ERPNEXT_API_SECRET=a5072ed7d0c86ca
```

---

## 🎨 Step 6: Apply Custom Theme

### 6.1 Via ERPNext UI

1. Navigate to **Website → Website Settings**
2. Find **"Custom CSS"** field
3. Paste contents from: `bookingzone_hospitality/public/css/bookingzone-theme.css`
4. Save

### 6.2 Via API

```python
import requests

theme_css = open("bookingzone_hospitality/public/css/bookingzone-theme.css").read()

response = requests.post(
    f"{ERPNEXT_URL}/api/method/frappe.client.set_value",
    headers=headers,
    json={
        "doctype": "Website Settings",
        "name": "Website Settings",
        "fieldname": "custom_css",
        "value": theme_css
    }
)
```

---

## 🧪 Step 7: Testing

### 7.1 Create Test Data

```python
# Create test room types
room_types = [
    {"name": "Standard Room", "base_rate": 99.00},
    {"name": "Deluxe Room", "base_rate": 149.00},
    {"name": "Suite", "base_rate": 249.00},
    {"name": "Presidential Suite", "base_rate": 499.00}
]

# Create test venues
venues = [
    {"name": "Bowling Lane 1", "type": "Bowling", "hourly_rate": 35.00},
    {"name": "Bowling Lane 2", "type": "Bowling", "hourly_rate": 35.00},
    {"name": "VR Arena", "type": "VR", "hourly_rate": 50.00},
    {"name": "Laser Tag Arena", "type": "Laser Tag", "session_rate": 15.00}
]
```

### 7.2 Test Workflows

1. **Hotel Reservation Flow**
   - Create reservation
   - Confirm reservation
   - Check in
   - Add charges
   - Check out

2. **Entertainment Booking Flow**
   - Create booking
   - Assign venues
   - Process payment
   - Complete booking

3. **Game Card Flow**
   - Issue new card
   - Load balance
   - Make purchases
   - Check balance
   - Reload

---

## 📈 Step 8: Power BI Integration

### 8.1 Configure Data Source

In Power BI Desktop:

1. **Get Data → Web**
2. Enter URL: `https://bzone.v.erpnext.com/api/resource/[DocType]`
3. Select **Basic** authentication
4. Enter API credentials

### 8.2 Sample Power Query

```powerquery
let
    Source = Json.Document(
        Web.Contents(
            "https://bzone.v.erpnext.com/api/resource/Hotel Reservation",
            [
                Headers = [
                    Authorization = "token 1361fca71dab116:a5072ed7d0c86ca"
                ],
                Query = [
                    fields = "[\"*\"]",
                    limit_page_length = "1000"
                ]
            ]
        )
    ),
    data = Source[data],
    #"Converted to Table" = Table.FromList(data, Splitter.SplitByNothing(), null, null, ExtraValues.Error)
in
    #"Converted to Table"
```

---

## 🔒 Step 9: Security Configuration

### 9.1 Enable HTTPS

Frappe Cloud automatically provisions SSL certificates.

### 9.2 Configure Role Permissions

```python
# Set permissions for Hotel Reservation
permissions = [
    {"role": "System Manager", "read": 1, "write": 1, "create": 1, "delete": 1},
    {"role": "Front Desk Agent", "read": 1, "write": 1, "create": 1, "delete": 0},
    {"role": "Guest", "read": 1, "write": 0, "create": 0, "delete": 0}
]
```

### 9.3 API Rate Limiting

Configure in `site_config.json`:
```json
{
  "rate_limit": {
    "limit": 300,
    "window": 300
  }
}
```

---

## 📱 Step 10: Mobile App Configuration (Optional)

### 10.1 Enable Mobile API

Navigate to **Setup → System Settings**:
- Enable **"Allow Login using Mobile No"**
- Enable **"Allow Login using User Name"**

### 10.2 Configure Push Notifications

```python
# Firebase configuration
frappe.conf.push_notification = {
    "firebase_config": {
        "api_key": "YOUR_FIREBASE_API_KEY",
        "project_id": "bookingzone-app"
    }
}
```

---

## ✅ Verification Checklist

After deployment, verify:

- [ ] Site is accessible at https://bzone.v.erpnext.com
- [ ] Custom theme is applied
- [ ] All DocTypes are created (Hotel Reservation, Booking, Game Card)
- [ ] API endpoints are working
- [ ] Role permissions are configured
- [ ] Data import is complete
- [ ] Power BI connection works
- [ ] Keyboard shortcuts function (Alt+B, Alt+R, etc.)

---

## 🆘 Troubleshooting

### Common Issues

**1. App Not Showing After Install**
```bash
# Clear cache via API
curl -X POST "https://bzone.v.erpnext.com/api/method/frappe.clear_cache" \
  -H "Authorization: token API_KEY:API_SECRET"
```

**2. Theme Not Applying**
- Check Browser Console for CSS errors
- Clear browser cache
- Verify CSS file path in hooks.py

**3. Migration Errors**
- Check Frappe Cloud logs
- Run `bench --site sitename migrate` manually

**4. Permission Denied**
- Verify user role assignments
- Check DocType permissions

---

## 📞 Support

- **Frappe Cloud Support**: support@frappe.cloud
- **Documentation**: https://docs.frappe.io
- **Community**: https://discuss.frappe.io

---

## 🎉 Congratulations!

Your BookingZone Hospitality system is now deployed and ready to use!

Next Steps:
1. Train staff on the new system
2. Configure payment gateways
3. Set up automated reports
4. Enable customer portal (optional)

---

*Document Version: 1.0*  
*Last Updated: December 27, 2024*

