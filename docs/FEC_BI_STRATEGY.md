# United Skates (FEC) Business Intelligence Strategy
## C-Suite Analysis & Data Modernization Plan

### 1. Executive Summary
**Current State:** The "Business Intelligence Reporting 1.0" dataset contains rich raw data (104 tables) from Square (POS), Bookings (Parties), Google Analytics (Web), and QBO (Financials). However, it lacks a **unified data model**. Data exists in silos (Square vs. Bookings), preventing holistic view of guest value. Measures are rudimentary (basic sums), missing critical FEC profitability metrics.

**Strategic Goal:** Transform from "Data Reporting" (What happened?) to "Business Intelligence" (Why it happened & How to improve).

### 2. C-Suite Persona Analysis

#### 🏢 CEO (Growth & Strategy)
*   **Primary Question:** "How do we scale revenue per guest?"
*   **Missing Insights:**
    *   **Per-Capita Spending (PerCap):** No unified view of `(Arcade + F&B + Skate) / Total Guests`.
    *   **Product Mix:** What % of revenue is high-margin (Arcade/Skate) vs. low-margin (F&B)?
    *   **Customer LTV:** Linking a booking parent to their walk-in credit card usage.

#### 💰 CFO (Profitability & Efficiency)
*   **Primary Question:** "Where are we bleeding margin?"
*   **Missing Insights:**
    *   **Prime Cost:** No real-time view of `(COGS + Labor) / Revenue`.
    *   **Labor Efficiency:** `Revenue per Labor Hour` (SPLH) by department.
    *   **Breakage:** Unspent value on game cards/gift cards (100% profit) is not explicitly tracked as a metric.

#### 🎡 CPO (Product & Experience)
*   **Primary Question:** "Which party packages drive the best experience and upsells?"
*   **Missing Insights:**
    *   **Upsell Capture Rate:** % of parties adding "Goodie Bags" or "Lazer Tag".
    *   **Host Performance:** Which party hosts generate the highest tips/feedback? (Partially exists in `Add-on Sales by Host`).
    *   **Conversion Funnel:** Web Traffic (GA4) -> Booking Started -> Booking Paid.

---

### 3. Data Model Modernization (Star Schema)

We will create a **Virtual Star Schema** using DAX views and relationships on top of the existing tables.

#### **Fact Tables (The "What")**
1.  **`Fact_UnifiedSales`**:
    *   Source: Union of `square order_line_item` and `bookingitemdetail`.
    *   Columns: `Date`, `Time`, `LocationID`, `ProductID`, `CustomerID`, `EmployeeID`, `Revenue`, `Tax`, `Discount`, `Quantity`, `RevenueCenter` (e.g., "Party", "Cafe", "Arcade").
2.  **`Fact_Labor`**:
    *   Source: `square shift` / `square employee_wage`.
    *   Columns: `Date`, `EmployeeID`, `Department`, `HoursWorked`, `LaborCost`.

#### **Dimension Tables (The "Who, Where, When")**
1.  **`Dim_Date`**: (Already exists as `Dim_Date`) - Add Fiscal Weeks, "School Holiday" flags.
2.  **`Dim_Product`**:
    *   Source: `square catalog_item` + `bookingitems`.
    *   Attributes: `Category`, `MarginType` (High/Low), `Department`.
3.  **`Dim_Customer`**:
    *   Source: `customers` + `square customer`.
    *   Attributes: `Email`, `Phone`, `TotalVisits`, `LastVisitDate`.

---

### 4. New Key Performance Indicators (KPIs)

#### **Revenue & Growth**
*   **`[Total Revenue Unified]`**: `[Square Sales] + [Booking Revenue]`
*   **`[PerCap]`**: `[Total Revenue Unified] / ([Booking Guests] + [Walk-in Guests])`
*   **`[Arcade Mix %]`**: `CALCULATE([Total Revenue Unified], Dim_Product[Category]="Arcade") / [Total Revenue Unified]`

#### **Profitability**
*   **`[Labor %]`**: `SUM(Fact_Labor[LaborCost]) / [Total Revenue Unified]` (Target: < 25%)
*   **`[Gross Margin $]`**: `[Total Revenue Unified] - [Estimated COGS]`
*   **`[Flow-Through %]`**: `(ThisYear[GrossProfit] - LastYear[GrossProfit]) / (ThisYear[Revenue] - LastYear[Revenue])`

#### **Operational Efficiency**
*   **`[SPLH]` (Sales per Labor Hour)**: `[Total Revenue Unified] / SUM(Fact_Labor[HoursWorked])`
*   **`[Party Upsell %]`**: `(Count of Parties with >$50 Add-ons) / (Total Parties)`

---

### 5. Implementation Plan

**Phase 1: Create Unified Measures (Immediate)**
Implement the DAX measures defined above into the existing dataset using XMLA.

**Phase 2: Dashboard Views**
1.  **Executive Overview:** Revenue, Labor %, PerCap, YoY Growth.
2.  **Party Performance:** Bookings count, Avg Party Value, Upsell penetration.
3.  **Location Pulse:** Real-time sales vs. Labor (if Square data is live).

**Phase 3: Advanced Analytics**
*   **Forecasting:** Use `bookingitems` future dates to project next month's revenue.
*   **Churn Analysis:** Identify customers who haven't visited in 90 days.

This plan transforms United Skates' data from "Receipts" to "Intelligence".

