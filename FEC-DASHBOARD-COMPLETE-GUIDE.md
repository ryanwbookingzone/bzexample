# 🎮 FEC Management Dashboard - Complete Guide

## ✅ Dashboard Created

A **4-page Power BI dashboard** for Family Entertainment Center management:

1. **Executive Overview** - 6 visuals
2. **Revenue Analysis** - 6 visuals
3. **Customer Analytics** - 7 visuals
4. **Operations Dashboard** - 8 visuals

**Total Visuals:** 27

---

## 📊 Dashboard Pages


### Executive Overview

- **Total Revenue** (card)
- **Total Transactions** (card)
- **Average Transaction Value** (card)
- **Revenue by Day of Week** (columnChart)
- **Revenue Trend** (lineChart)
- **Top 5 Activities by Revenue** (columnChart)


### Revenue Analysis

- **Revenue by Activity Category** (donutChart)
- **Revenue by Hour of Day** (lineChart)
- **Revenue per Square Foot** (card)
- **Year-over-Year Growth** (card)
- **Monthly Revenue Trend** (lineChart)
- **Revenue by Activity Detail** (table)


### Customer Analytics

- **Total Customers** (card)
- **New Customers This Month** (card)
- **Average Party Size** (card)
- **Customer Lifetime Value** (card)
- **Customer Acquisition Trend** (lineChart)
- **Birthday Month Distribution** (columnChart)
- **Customer Insights** (table)


### Operations Dashboard

- **Labor Cost % of Revenue** (gauge)
- **Total Labor Hours** (card)
- **Revenue per Labor Hour** (card)
- **Labor Cost Trend** (lineChart)
- **Transactions by Day Part** (columnChart)
- **Activity Utilization %** (table)
- **Labor Hours by Day** (columnChart)
- **Labor Efficiency Score** (card)


---

## 📐 Measures Included


### Total Revenue
```dax
SUM(Transactions[Amount])
```
**Purpose:** Total revenue across all transactions


### Total Transactions
```dax
COUNTROWS(Transactions)
```
**Purpose:** Total count of transactions


### Average Transaction Value
```dax
AVERAGEX(Transactions, Transactions[Amount])
```
**Purpose:** Average transaction amount


### Hour of Day
```dax
HOUR(Transactions[Date])
```
**Purpose:** Hour component of transaction time


### Revenue per Square Foot
```dax
DIVIDE(SUM(Transactions[Amount]), SUM(Activities[SquareFootage]))
```
**Purpose:** Revenue efficiency by space utilization


### YoY Growth
```dax
VAR CurrentYearRevenue = CALCULATE([Total Revenue], YEAR(Calendar[Date]) = YEAR(TODAY())) VAR PreviousYearRevenue = CALCULATE([Total Revenue], YEAR(Calendar[Date]) = YEAR(TODAY()) - 1) RETURN DIVIDE(CurrentYearRevenue - PreviousYearRevenue, PreviousYearRevenue)
```
**Purpose:** Year-over-year revenue growth percentage


### Total Customers
```dax
DISTINCTCOUNT(Customers[CustomerID])
```
**Purpose:** Count of unique customers


### New Customers This Month
```dax
CALCULATE(DISTINCTCOUNT(Customers[CustomerID]), MONTH(Customers[JoinDate]) = MONTH(TODAY()) && YEAR(Customers[JoinDate]) = YEAR(TODAY()))
```
**Purpose:** New customers acquired this month


### Average Party Size
```dax
AVERAGEX(VALUES(Transactions[TransactionID]), COUNTROWS(RELATEDTABLE(Transactions)))
```
**Purpose:** Average number of people per transaction


### Customer Lifetime Value
```dax
DIVIDE([Total Revenue], [Total Customers])
```
**Purpose:** Average revenue per customer


### New Customers Daily
```dax
CALCULATE(DISTINCTCOUNT(Customers[CustomerID]), Customers[JoinDate] = MAX(Calendar[Date]))
```
**Purpose:** New customers per day


### Total Spent
```dax
SUMX(RELATEDTABLE(Transactions), Transactions[Amount])
```
**Purpose:** Total amount spent per customer


### Visit Count
```dax
COUNTROWS(RELATEDTABLE(Transactions))
```
**Purpose:** Number of visits per customer


### Last Visit Date
```dax
MAX(RELATEDTABLE(Transactions)[Date])
```
**Purpose:** Most recent visit date


### Labor Cost Percentage
```dax
DIVIDE([Daily Labor Cost], [Total Revenue]) * 100
```
**Purpose:** Labor cost as percentage of revenue


### Total Labor Hours
```dax
SUM(Labor[HoursWorked])
```
**Purpose:** Total hours worked


### Revenue per Labor Hour
```dax
DIVIDE([Total Revenue], [Total Labor Hours])
```
**Purpose:** Revenue efficiency per labor hour


### Daily Labor Cost
```dax
SUMX(Labor, Labor[HoursWorked] * Labor[HourlyCost])
```
**Purpose:** Total daily labor cost


### Day Part
```dax
VAR HourOfDay = HOUR(Transactions[Date]) RETURN SWITCH(TRUE(), HourOfDay < 12, "Morning", HourOfDay < 17, "Afternoon", HourOfDay < 21, "Evening", "Night")
```
**Purpose:** Time period of day for transactions


### Utilization Percentage
```dax
VAR ActivityTransactions = COUNTROWS(RELATEDTABLE(Transactions)) VAR TotalTransactions = COUNTROWS(ALL(Transactions)) RETURN DIVIDE(ActivityTransactions, TotalTransactions) * 100
```
**Purpose:** Activity utilization as percentage of total


### Labor Efficiency Score
```dax
VAR OptimalRatio = 0.25 VAR CurrentRatio = [Labor Cost Percentage] / 100 RETURN (1 - ABS(CurrentRatio - OptimalRatio) / OptimalRatio) * 100
```
**Purpose:** Labor efficiency score based on optimal ratios


---

## 🚀 How to Use

### Option 1: Import into Power BI Desktop

1. **Copy DAX Measures** (from ./temp/fec-measures.dax)
   - Open Power BI Desktop
   - Connect to "Business Intelligence Reporting 1.0"
   - Create each measure in the appropriate table

2. **Create Report Structure**
   - Create 4 pages with the names above
   - Add visuals manually based on the spec

3. **Or use the TMDL file** (advanced):
   - Follow the PBIP import process in previous guides
   - Reference: FEC_Dashboard_2025-11-28T01-14-09-317Z.tmdl

### Option 2: Use Advanced Automation

Run the automation script:
```bash
npx tsx scripts/advanced-fabric-automation.ts
```

This will build the dashboard programmatically.

---

## 🎯 Key Insights for FEC Operators

### Executive Overview
- **Daily Revenue** tracking with trends
- **Day-of-week** patterns for staffing
- **Top activities** driving revenue

### Revenue Analysis
- **Activity breakdown** to optimize offerings
- **Hourly patterns** for dynamic pricing
- **Square footage efficiency** metrics

### Customer Analytics
- **Lifetime value** for marketing ROI
- **Acquisition trends** to measure growth
- **Birthday tracking** for promotions

### Operations
- **Labor cost %** to maintain profitability
- **Productivity metrics** per employee
- **Activity utilization** to maximize assets

---

## 📈 Success Metrics

Track these KPIs weekly:
- Revenue growth %
- Average transaction value
- Customer retention rate
- Labor cost as % of revenue
- Revenue per square foot

---

## 🔧 Next Steps

1. ✅ Review the dashboard spec in ./temp/fec-dashboard-spec.json
2. ✅ Import DAX measures from ./temp/fec-measures.dax
3. ✅ Build report in Power BI Desktop
4. 📤 Publish to Power BI Service
5. 📅 Schedule data refresh
6. 👥 Share with your team

---

**Generated:** 11/27/2025, 8:14:09 PM
**Dataset:** Business Intelligence Reporting 1.0
**Workspace:** BZ Report Customer Embed Workspace

**Files:**
- Dashboard spec: ./temp/fec-dashboard-spec.json
- TMDL definition: FEC_Dashboard_2025-11-28T01-14-09-317Z.tmdl
- DAX measures: ./temp/fec-measures.dax
- Schema reference: ./temp/fec-dataset-schema.json
