# Family Entertainment Center (FEC) C-Suite Dashboard Specification

## Overview
This dashboard is designed for the C-Suite (CEO, CFO, CPO) of a Family Entertainment Center (e.g., United Skates) to monitor real-time business performance across POS (Square) and BookingZone (Parties).

**Data Source:** Business Intelligence Reporting 1.0 (Power BI Dataset)
**Target Audience:** CEO, CFO, CPO

---

## 1. Executive Summary (CEO View)
**Goal:** Instant pulse on business health, per-capita spending, and growth.

### Top-Level KPIs (Card Visuals)
- **Total Revenue Unified** (New Measure)
  - *Definition:* Combined revenue from Square POS + BookingZone Parties.
  - *Target:* YoY Growth > 10%
- **Total Guests Unified** (New Measure)
  - *Definition:* Combined guest count.
  - *Trend:* Line chart overlapping with Revenue.
- **PerCap (Revenue Per Guest)** (New Measure)
  - *Definition:* Total Revenue / Total Guests.
  - *Target:* > $18.00
  - *Visual:* Gauge Chart (Red < $15, Yellow $15-$18, Green > $18).

### Visuals
1.  **Revenue Composition (Donut Chart):**
    - Segments: Party Revenue (BookingZone) vs. Walk-in/Arcade/F&B (Square).
    - *Insight:* Are we too dependent on one stream?
2.  **Weekly Revenue Trend (Line Chart):**
    - X-Axis: Week Number.
    - Y-Axis: Total Revenue Unified.
    - Legend: This Year vs. Last Year.

---

## 2. Financial Performance (CFO View)
**Goal:** Profitability, labor efficiency, and cost control.

### Key Metrics
- **Labor % of Revenue** (Pending Column Verification)
  - *Target:* < 25%
  - *Visual:* Line Chart with constant line at 25%.
- **Net Sales** (Existing Measure)
  - *Context:* Revenue net of discounts and tax.
- **Total Discounts** (Existing Measure)
  - *Insight:* Are we discounting too heavily to drive traffic?

### Visuals
1.  **Sales Per Labor Hour (SPLH) (Pending):**
    - *Visual:* Bar Chart by Hour of Day.
    - *Insight:* Identify overstaffed/understaffed hours.
2.  **Revenue by Category (Matrix):**
    - Rows: Category (Arcade, Cafe, Skate, Parties).
    - Values: Total Sales, % of Total.

---

## 3. Product & Growth (CPO View)
**Goal:** Product adoption, upsell rates, and conversion optimization.

### Key Metrics
- **Party Upsell Rate** (New Measure - Deployed)
  - *Definition:* % of bookings that include at least one add-on.
  - *Target:* > 40%
  - *Visual:* Card + Trend Line.
- **Add-on Sales by Host** (Existing Measure)
  - *Insight:* Which party hosts are the best sellers?

### Visuals
1.  **Top Add-ons (Bar Chart):**
    - Y-Axis: Add-on Name.
    - X-Axis: Total Revenue from Add-on.
    - *Action:* Promote top sellers, bundle low sellers.
2.  **Booking Conversion Funnel (Funnel Chart):**
    - *Note:* Requires "Viewed Booking Page" data (if available in Google Analytics tables).
    - Stages: Views -> Started Booking -> Completed Booking.

---

## Implementation Steps

### Phase 1: Deployed Metrics (Ready to Visualize)
The following measures have been successfully deployed to the dataset and are available for immediate use in Power BI Desktop:
1.  **Total Revenue Unified**: `[Total Sales] + SUM(bookingitemdetail[allocation])`
2.  **Party Upsell Rate**: `DIVIDE(CALCULATE(DISTINCTCOUNT(bookings[id]), bookingaddons[price] > 0), DISTINCTCOUNT(bookings[id]), 0)`

### Phase 2: Pending Metrics (Requires Column Mapping)
The following measures require verification of the underlying Square data columns (`guest_count`, `hours_worked`, `hourly_rate`). Once the correct columns are identified in the `square transaction` and `square shift` tables, uncomment them in `scripts/deploy-fec-measures.ts` and re-run.

1.  **Total Guests Unified** (Needs `square transaction[guest_count]`)
2.  **Labor Cost Total** (Needs `square employee_wage[hourly_rate]`)
3.  **PerCap** (Depends on Total Guests)
4.  **Labor %** (Depends on Labor Cost)

### Next Steps
1.  Open Power BI Desktop.
2.  Connect to **"Business Intelligence Reporting 1.0"** (Power BI Datasets).
3.  Create the tabs described above using the new "Key Measures" table.

