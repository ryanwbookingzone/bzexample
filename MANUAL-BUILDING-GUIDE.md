# 🎯 Manual Dashboard Building Guide - Step by Step

Since browser automation can't reliably click on Power BI's visual icons, here's the **FASTEST manual method** to build your dashboard:

## 📋 **Quick Build Method (30 minutes)**

###Visual 4: Revenue Trend Line Chart
1. Click blank canvas area
2. In **Visualizations pane**, click the **Line chart** icon (looks like a line going up)
3. In **Data pane**, expand **bookingitems** table
4. **Drag `created_at`** to **X-axis** well
5. **Drag `total_amount`** to **Y-axis** well
6. Power BI will auto-aggregate to SUM
7. Click the visual title, type "Revenue Trend"
8. Resize and position below the cards

### Visual 5: Revenue by Account Bar Chart  
1. Click blank canvas area
2. Click **Clustered bar chart** icon in Visualizations
3. Expand **account_management** table in Data pane
4. **Drag `account_name`** to **Y-axis**
5. Expand **bookingitems** table
6. **Drag `total_amount`** to **X-axis**
7. Title: "Revenue by Account"
8. Click the sort icon, choose "Sort descending"

### Visual 6: Booking Status Donut Chart
1. Click blank canvas
2. Click **Donut chart** icon in Visualizations
3. Expand **bookingitems**
4. **Drag `status`** to **Legend**
5. **Drag `booking_id`** to **Values** (will auto-count)
6. Title: "Booking Status"

### Visual 7: Top Activities Table
1. Click blank canvas
2. Click **Table** icon in Visualizations
3. Expand **bookingitems**
4. **Drag these fields to Columns:**
   - `activity_name`
   - `booking_id` (will show COUNT)
   - `total_amount` (will show SUM)
5. Title: "Top Activities"

## 🚀 **PAGE 2 - Create New Page**

1. Click the **+ (plus)** button at the bottom (next to "Page 1")
2. Right-click the new page tab, choose "Rename"
3. Type "Activity Performance"

### Continue with 6 more visuals for Activity Performance page...
### Then PAGE 3 - Customer Analytics...
### Then PAGE 4 - Financial Deep Dive...

---

## ⚡ **FASTER ALTERNATIVE: Use the Power BI Desktop App**

Since the web editor has limitations, I recommend:

1. **Download Power BI Desktop** (free from Microsoft)
2. **Connect to the same dataset** (Business Intelligence Reporting 1.0)
3. **Use the TMDL files I generated** - just open `FEC-Dashboard.pbip`
4. **Drag and drop is MUCH faster** in Desktop
5. **Publish back to the service** when done

Would you like me to:
1. Create a PowerShell automation script for Power BI Desktop?
2. Generate complete TMDL for all 40+ visuals?
3. Create a video tutorial showing the drag-and-drop process?


