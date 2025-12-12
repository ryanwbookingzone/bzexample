# 📊 FEC Dashboard Measures - Quick Reference Guide

## 🎯 **Dashboard Page Recommendations**

---

### **📈 Page 1: Executive Overview**

#### KPI Cards (Top Row)
```dax
[Total Revenue]                    // Primary revenue metric
[Total Bookings]                   // Volume indicator
[Average Revenue Per Customer (ARPC)]  // $30-50 target
[Revenue Realization Rate]         // >85% target
[Customer Health Score]            // 0-100, >70 = healthy
[Operational Health Score]         // 0-100, >70 = excellent
```

#### Charts
- **Revenue Trend (Line)**: 
  - X-axis: BookingDate (Month)
  - Y-axis: `[Revenue Month-to-Date (MTD)]`, `[Revenue YoY Variance]`
  
- **Revenue by Venue (Bar)**:
  - Axis: VenueType
  - Values: `[Total Revenue]`, `[Market Share by Venue Type]`
  
- **Top Performers (Table)**:
  - Columns: VenueType, `[Total Revenue]`, `[Venue Type Performance Index]`, `[Booking Conversion Rate]`

---

### **👥 Page 2: Customer Analytics**

#### KPI Cards
```dax
[Unique Customers]                 // Customer count
[Customer Retention Rate]          // 30-40% target
[Customer Lifetime Value (CLV)]    // Average LTV
[CAC to CLV Ratio]                 // <0.20 target
[New Customers]                    // Acquisition metric
[Returning Customers]              // Loyalty metric
```

#### Charts
- **New vs Returning (Donut)**:
  - Legend: Custom column (New/Returning)
  - Values: `[New Customers]`, `[Returning Customers]`
  
- **CLV Distribution (Histogram)**:
  - Axis: Revenue Bucket
  - Values: `[Customer Lifetime Value (CLV)]`
  
- **High Value Customers (Table)**:
  - Columns: BookingID (customer proxy), `[Total Revenue]`, `[Average Bookings Per Customer]`
  - Filter: `[High Value Customers]` > 0

---

### **⚙️ Page 3: Operational Performance**

#### KPI Cards
```dax
[Booking Conversion Rate]          // >80% target
[Cancellation Rate]                // <15% target
[No-Show Rate]                     // <10% target
[Attrition Rate]                   // <25% target
[Staff Efficiency Score]           // >3.0 target
[Average Length of Stay (Hours)]   // 2.5 hrs benchmark
```

#### Charts
- **Booking Funnel**:
  - Stages: `[Total Bookings]` → `[Completed Bookings]` → Lost: `[Cancelled Count]`, `[No-Show Count]`
  
- **Conversion by Venue (Bar)**:
  - Axis: VenueType
  - Values: `[Booking Conversion Rate]`, `[Completion Rate]`
  
- **Lost Revenue Analysis (Stacked Bar)**:
  - Axis: Month
  - Values: `[Lost Revenue - Cancellations]`, `[Lost Revenue - No Shows]`

---

### **📊 Page 4: Capacity & Utilization**

#### KPI Cards
```dax
[Venue Capacity Utilization %]     // 60-80% target
[Average Occupancy Rate]           // 50-70% target
[Peak Hour Utilization]            // Pricing opportunity
[Off-Peak Utilization]             // >30% target
[Turnover Rate]                    // Capacity cycles
[Capacity Pressure Index]          // <90% = no expansion needed
```

#### Charts
- **Utilization Heatmap (Matrix)**:
  - Rows: VenueType
  - Columns: Time Slot
  - Values: `[Venue Type Utilization]`
  
- **Peak Hours Analysis (Line)**:
  - X-axis: Time Slot
  - Y-axis: `[Total Bookings]`, `[Revenue Per Hour]`
  
- **Capacity Trend (Combo)**:
  - Line: `[Venue Capacity Utilization %]`
  - Column: `[Total Guests]`
  - Axis: Month

---

### **💰 Page 5: Financial Performance**

#### KPI Cards
```dax
[Gross Revenue (Realized)]         // Actual collected
[Gross Profit Margin %]            // 60-70% target
[EBITDA Margin %]                  // 20-30% target
[Revenue Per Square Foot]          // $450 benchmark
[Labor Cost %]                     // 20-30% target
[Break-Even Bookings]              // Safety threshold
```

#### Charts
- **P&L Waterfall**:
  - Categories: Total Revenue → COGS (-35%) → OpEx (-25%) → EBITDA
  - Use: `[Total Revenue]`, `[Gross Profit Margin %]`, `[EBITDA Margin %]`
  
- **Margin Trends (Line)**:
  - X-axis: Month
  - Y-axis: `[Gross Profit Margin %]`, `[EBITDA Margin %]`, `[Labor Cost %]`
  
- **Break-Even Analysis (Combo)**:
  - Column: `[Total Bookings]`
  - Line: `[Break-Even Bookings]`
  - Tooltip: `[Safety Margin %]`

---

### **🔮 Page 6: Time Intelligence & Forecasting**

#### KPI Cards
```dax
[Revenue YoY Growth %]             // 15-25% target
[Revenue MoM Growth %]             // Short-term momentum
[Revenue Forecast (Next Month)]    // Planning metric
[Bookings MoM Growth %]            // Volume momentum
[Rolling 3 Month Revenue]          // Trend smoothing
```

#### Charts
- **YoY Comparison (Clustered Column)**:
  - Axis: Month
  - Values: `[Total Revenue]`, `[Revenue Last Year (LY)]`
  - Tooltip: `[Revenue YoY Growth %]`, `[Revenue YoY Variance]`
  
- **Trend Decomposition (Line)**:
  - X-axis: BookingDate
  - Y-axis: `[Rolling 3 Month Revenue]`, `[Revenue Forecast (Next Month)]`
  
- **Growth Acceleration (Area)**:
  - X-axis: Month
  - Y-axis: `[Revenue MoM Growth %]`, `[Bookings MoM Growth %]`

---

## 🎨 **Segmentation Columns**

Use these calculated columns for slicing and filtering:

### For Revenue Analysis
```dax
[Revenue Bucket]           // Low, Medium, High, Premium
[Value Per Hour Tier]      // Low/Medium/High/Premium Yield
```

### For Customer Segmentation
```dax
[Party Size Segment]       // Small (1-2), Medium (3-4), Large (5-8), Extra Large (9+)
```

### For Time Analysis
```dax
[Booking Day Type]         // Weekend, Weekday
[Time Slot]                // Morning, Afternoon, Evening, Night
[DayOfWeek]                // Monday, Tuesday, etc.
[Month]                    // January 2024, February 2024, etc.
```

### For Operations
```dax
[Duration Bucket]          // Quick, Standard, Extended, Marathon
[Status]                   // Completed, Cancelled, No-Show, Confirmed
```

---

## 🔧 **Common Filters & Slicers**

### Recommended Slicers for All Pages
1. **Date Range** (BookingDate)
2. **Venue Type** (multi-select)
3. **Booking Day Type** (Weekend/Weekday)
4. **Status** (for what-if analysis)

### Advanced Filters
- **High Value Customers Only**: `[High Value Customer %]` > 0
- **Peak Hours Only**: `[Time Slot]` = "Evening (5-9)"
- **Profitable Bookings**: `[Gross Margin Per Booking]` > 0
- **At-Risk Customers**: `[Customer Health Score]` < 50

---

## 📐 **DAX Pattern Examples**

### Creating Custom Measures

#### **Revenue Per [Custom Dimension]**
```dax
Revenue Per [Dimension] = 
DIVIDE(
    [Total Revenue],
    DISTINCTCOUNT(Entertainment_Demo_Data[[Dimension]]),
    0
)
```

#### **% of Total Pattern**
```dax
% of Total Revenue = 
DIVIDE(
    [Total Revenue],
    CALCULATE([Total Revenue], ALL(Entertainment_Demo_Data[[Dimension]])),
    0
)
```

#### **Ranking Pattern**
```dax
Venue Type Rank = 
RANKX(
    ALL(Entertainment_Demo_Data[VenueType]),
    [Total Revenue],
    ,
    DESC,
    DENSE
)
```

#### **Period Comparison Pattern**
```dax
vs Previous Month = 
VAR CurrentValue = [Total Revenue]
VAR PreviousValue = CALCULATE([Total Revenue], DATEADD(Entertainment_Demo_Data[BookingDate], -1, MONTH))
RETURN
DIVIDE(CurrentValue - PreviousValue, PreviousValue, 0)
```

---

## 🎯 **KPI Target Setting**

### How to Add Target Lines

#### Example: Revenue Target
```dax
Revenue Target = 
VAR MonthlyTarget = 100000  // Adjust per your business
VAR DaysInMonth = DISTINCTCOUNT(Entertainment_Demo_Data[BookingDate])
RETURN MonthlyTarget
```

#### Example: Occupancy Target
```dax
Occupancy Target = 0.70  // 70% target
```

Use these target measures as constant lines in your charts to show performance vs goals.

---

## 🚨 **Alert Thresholds**

### Red Flags (Immediate Action Required)
- `[Revenue Realization Rate]` < 75%
- `[Booking Conversion Rate]` < 70%
- `[Cancellation Rate]` > 20%
- `[No-Show Rate]` > 15%
- `[Customer Health Score]` < 50
- `[Operational Health Score]` < 50
- `[EBITDA Margin %]` < 15%

### Yellow Warnings (Monitor Closely)
- `[Revenue Realization Rate]` < 85%
- `[Booking Conversion Rate]` < 80%
- `[Customer Retention Rate]` < 25%
- `[CAC to CLV Ratio]` > 0.25
- `[Venue Capacity Utilization %]` < 50% or > 85%
- `[Safety Margin %]` < 20%

### Green Targets (Excellent Performance)
- `[Revenue YoY Growth %]` > 20%
- `[EBITDA Margin %]` > 25%
- `[Customer Health Score]` > 75
- `[Operational Health Score]` > 75
- `[Net Promoter Score (Proxy)]` > 60

---

## 📱 **Mobile Dashboard Layout**

For mobile viewing, prioritize these 12 KPIs:

### Critical 4
1. `[Total Revenue]`
2. `[Total Bookings]`
3. `[Revenue Realization Rate]`
4. `[Booking Conversion Rate]`

### Strategic 4
5. `[Revenue YoY Growth %]`
6. `[Customer Retention Rate]`
7. `[EBITDA Margin %]`
8. `[Venue Capacity Utilization %]`

### Health 4
9. `[Customer Health Score]`
10. `[Operational Health Score]`
11. `[Cancellation Rate]`
12. `[No-Show Rate]`

---

## 🔍 **Troubleshooting**

### Measure Shows BLANK
- Check filter context (is date range excluding all data?)
- Verify Status values (completed bookings only?)
- Check for DIVIDE by zero scenarios

### Measure Shows Unexpected Values
- Review calculated column dependencies
- Check assumed parameters (venue size, staff count, etc.)
- Verify time intelligence functions have continuous dates

### Performance Issues
- Minimize use of measures with ALL() in large datasets
- Consider aggregating to monthly level for history
- Use calculated columns sparingly (prefer measures)

---

## 📚 **Documentation Links**

- **Full Model Documentation**: FEC-COMPREHENSIVE-SEMANTIC-MODEL.md
- **Industry Benchmarks**: Section 📚 in main doc
- **Configuration**: Section 🔧 in main doc
- **Deployment**: Section 📁 in main doc

---

**Quick Reference Created**: November 28, 2025  
**Total Measures**: 75  
**Total Columns**: 9  
**Pages Supported**: 6 dashboard pages  
**Status**: ✅ Ready for dashboard development


