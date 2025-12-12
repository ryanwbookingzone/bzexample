# 🎯 FEC Dashboard - Final Build Plan

## 📊 **Current Status:**

### ✅ Completed:
1. Successfully logged into Power BI Service
2. Located workspace: "BZ Report Customer Embed Workspace"
3. Identified semantic model: "Business Intelligence Reporting 1.0" (a2bc7733-838a-42a5-982d-817a994b3038)
4. Confirmed available tables (20+ including bookingitems, bookingitemdetail, customers, etc.)
5. Attempted browser automation to create new report

### ❌ Issue Encountered:
- **Error**: "Failed to get access request info for this artifact" (Status code 405)
- **Root Cause**: Power BI Service web editor has permissions/licensing issues
- **Activity ID**: 5707a53c-7bcb-48e6-be5a-3cea788c71c0

---

## 🚀 **REVISED PLAN: Use Power BI Desktop + MCP**

Since the browser-based editor has permission issues, we'll use the **BEST approach**:

### **Option A: Power BI Desktop with MCP (RECOMMENDED)** ⭐

**Why This Works:**
- ✅ No licensing restrictions
- ✅ Full editing capabilities
- ✅ Can use Power BI Modeling MCP Server
- ✅ Can generate TMDL and import
- ✅ Then publish to service when done

**Steps:**
1. **Connect to Dataset via MCP**
   ```bash
   # Already have credentials in fabric-credentials.env
   FABRIC_DATASET_ID=a2bc7733-838a-42a5-982d-817a994b3038
   ```

2. **Generate Dashboard Spec**
   - Use Claude/Gemini to analyze schema
   - Create comprehensive visual specifications
   - Generate TMDL report definition

3. **Import into Power BI Desktop**
   - Open Power BI Desktop
   - Import TMDL file
   - Connect to live dataset
   - Visuals render automatically

4. **Fine-tune in Desktop**
   - Adjust layouts
   - Add interactions
   - Configure filters
   - Apply formatting

5. **Publish to Service**
   - Publish to workspace
   - Set up refresh schedule
   - Configure row-level security if needed

---

## 📋 **FEC Dashboard Specification**

### **Page 1: Executive Overview** 🏢
**Purpose**: High-level KPIs for management decisions

**Visuals (6)**:
1. **Total Revenue** (Card)
   - Measure: `SUM(bookingitems[total_amount])`
   - Format: Currency, $#,##0

2. **Total Bookings** (Card)
   - Measure: `DISTINCTCOUNT(bookingitems[id])`
   - Format: Whole number, #,##0

3. **Average Booking Value** (Card)
   - Measure: `AVERAGE(bookingitems[total_amount])`
   - Format: Currency, $#,##0

4. **Revenue Trend** (Line Chart)
   - X-axis: `bookingitems[created_at].[Month]`
   - Y-axis: `SUM(bookingitems[total_amount])`
   - Trend line: ON

5. **Revenue by Location** (Clustered Bar Chart)
   - Y-axis: `account_management[name]`
   - X-axis: `SUM(bookingitems[total_amount])`
   - Data labels: ON

6. **Top 10 Customers** (Table)
   - Columns: Customer Name, Total Revenue, Booking Count
   - Sort: Total Revenue DESC
   - Top N filter: 10

---

### **Page 2: Booking Analytics** 📅
**Purpose**: Understanding booking patterns and behavior

**Visuals (6)**:
1. **Bookings by Day of Week** (Column Chart)
   - X-axis: `WEEKDAY(bookingitems[created_at])`
   - Y-axis: `COUNT(bookingitems[id])`
   - Custom sort: Sun-Sat

2. **Bookings by Hour** (Line Chart)
   - X-axis: `HOUR(bookingitems[created_at])`
   - Y-axis: `COUNT(bookingitems[id])`
   - Shows peak booking times

3. **Booking Lead Time Distribution** (Histogram)
   - X-axis: `DATEDIFF(bookingitems[created_at], bookingitemdeta il[checkin], DAY)`
   - Bins: 0-7, 8-14, 15-30, 31-60, 61+

4. **Booking Status Breakdown** (Donut Chart)
   - Legend: `bookingitems[status]`
   - Values: `COUNT(bookingitems[id])`
   - Data labels with percentages

5. **Booking Source** (Funnel Chart)
   - Category: `bookingitems[source]` (Web, Phone, Walk-in, App)
   - Values: `COUNT(bookingitems[id])`

6. **Monthly Booking Trend** (Area Chart)
   - X-axis: `bookingitems[created_at].[Month]`
   - Y-axis: `COUNT(bookingitems[id])`
   - Fill: Semi-transparent

---

### **Page 3: Customer Insights** 👥
**Purpose**: Customer segmentation and lifetime value

**Visuals (6)**:
1. **New vs Returning Customers** (Donut Chart)
   - Categories: First-time, Repeat (≥2 visits)
   - Values: `DISTINCTCOUNT(bookingitemsguests[guest_id])`

2. **Customer Lifetime Value Distribution** (Scatter Plot)
   - X-axis: Number of Bookings
   - Y-axis: Total Revenue
   - Size: Average Booking Value
   - Play axis: Month

3. **Customer Acquisition Trend** (Line + Clustered Column)
   - Primary axis: New Customers (Column)
   - Secondary axis: Cumulative Total (Line)

4. **Top 20 Customers by Revenue** (Table)
   - Columns: Rank, Name, Total Revenue, Bookings, Avg Booking, Last Visit
   - Conditional formatting: Revenue bars

5. **Customer Age Demographics** (Clustered Column Chart)
   - X-axis: Age ranges (0-12, 13-17, 18-24, 25-34, 35-44, 45-54, 55+)
   - Y-axis: Count of customers
   - Data from `bookingitemsguests`

6. **Party Size Distribution** (Histogram)
   - X-axis: `COUNT(bookingitemsguests[guest_id])` per booking
   - Bins: 1-2, 3-5, 6-10, 11-20, 21+

---

### **Page 4: Activity & Resource Performance** 🎯
**Purpose**: Optimize activity offerings and resource allocation

**Visuals (6)**:
1. **Activity Utilization** (Gauge Charts - 4 across)
   - Bowling, Arcade, Laser Tag, Mini Golf
   - % of capacity booked
   - Target: 75% (green), 50-75% (yellow), <50% (red)

2. **Revenue by Activity Category** (Treemap)
   - Group: `bookingitems_categories[name]`
   - Values: `SUM(bookingitems[total_amount])`
   - Color saturation by revenue

3. **Activity Booking Frequency** (Matrix)
   - Rows: Activity
   - Columns: Day of Week
   - Values: Count of bookings
   - Heat map formatting

4. **Add-on Attachment Rate** (Clustered Bar)
   - Y-axis: `bookingaddons[name]`
   - X-axis: `DIVIDE(COUNT(bookings with addon), COUNT(all bookings))`
   - Target line: 25%

5. **Activity Revenue Trend** (Stacked Area)
   - X-axis: Month
   - Y-axis: Revenue
   - Legend: Top 5 activities

6. **Resource Availability Calendar** (Matrix)
   - Rows: Resources (lanes, tables, rooms)
   - Columns: Time slots
   - Values: Booked/Available
   - Conditional formatting: Red (booked), Green (available)

---

## 🎨 **Design Standards**

### **Color Palette**:
- **Primary**: #00A4EF (Fun Blue) - Main brand color
- **Secondary**: #FF6B35 (Vibrant Orange) - Urgency, actions
- **Accent**: #7B2CBF (Purple) - Premium features
- **Success**: #4CAF50 (Green) - Positive metrics
- **Warning**: #FFC107 (Amber) - Attention needed
- **Danger**: #F44336 (Red) - Critical issues

### **Typography**:
- **Titles**: Segoe UI Bold, 18pt
- **KPIs**: Segoe UI Semibold, 36pt
- **Labels**: Segoe UI Regular, 11pt
- **Data Labels**: Segoe UI Regular, 10pt

### **Layout Grid**:
- Canvas: 1280 x 720 (16:9 aspect ratio)
- Grid: 20px margins, 10px gutters
- Visual spacing: Minimum 15px between visuals

### **Interactivity**:
- **Cross-filtering**: All visuals interact
- **Drill-through**: From summary → detail pages
- **Tooltips**: Custom tooltips with additional metrics
- **Slicers**: 
  - Date Range (default: Last 90 days)
  - Location/Venue
  - Activity Category
  - Booking Status

---

## 🔄 **Next Steps:**

### **Immediate Actions:**
1. ✅ **Generate TMDL** using Power BI MCP + Claude
   - Analyze dataset schema
   - Create complete visual definitions
   - Generate .tmdl file

2. 📁 **Save TMDL File**
   - `FEC-Management-Dashboard.tmdl`
   - Include all 4 pages, 24 visuals

3. 🖥️ **Open in Power BI Desktop**
   - Import TMDL
   - Connect to live dataset
   - Validate all visuals render

4. 🎨 **Apply Formatting**
   - Colors, fonts, layouts
   - Conditional formatting
   - Interactions

5. 📤 **Publish to Service**
   - Upload to workspace
   - Set refresh schedule
   - Share with stakeholders

---

**Status**: Ready to execute! Would you like me to:
1. **Generate the TMDL now** using MCP + Claude?
2. **Create a standalone HTML report** with embedded visuals?
3. **Build in Power BI Desktop** step-by-step with you?

Choose option 1 for fastest automated generation! 🚀

