# 🎯 Power BI Copilot Prompts for FEC Management Dashboard

Copy and paste these prompts into Power BI Copilot one at a time to build your complete Family Entertainment Center dashboard.

## 📊 PAGE 1: Executive Overview

### Visual 1: Total Revenue Card
```
Create a card visual showing total revenue. Use SUM of total_amount from the bookingitems table. Format as currency with $ symbol. Title it "Total Revenue YTD". Make it large and prominent.
```

### Visual 2: Total Bookings Card
```
Create a card visual showing count of distinct booking_id from bookingitems table. Title it "Total Bookings". Format with comma separators. Place it next to the revenue card.
```

###Visual 3: Average Booking Value Card
```
Create a card visual showing average booking value. Calculate AVERAGE of total_amount from bookingitems table. Format as currency. Title it "Average Booking Value".
```

### Visual 4: Active Customers Card
```
Create a card visual showing count of distinct guest_id from bookingitemsguests table. Title it "Active Customers". Format with comma separators.
```

### Visual 5: Revenue Trend Line Chart
```
Create a line chart showing revenue over time. X-axis: created_at from bookingitems table (by month). Y-axis: SUM of total_amount. Add a trend line. Title it "Monthly Revenue Trend". Use a smooth line style.
```

### Visual 6: Revenue by Account Bar Chart
```
Create a clustered bar chart showing revenue by account. X-axis: account_name from account_management table. Y-axis: SUM of total_amount from bookingitems table. Sort descending by revenue. Title it "Top Accounts by Revenue".
```

### Visual 7: Booking Status Donut Chart
```
Create a donut chart showing booking distribution by status. Legend: status field from bookingitems table. Values: COUNT of booking_id. Show percentages. Title it "Bookings by Status".
```

---

## 🎪 PAGE 2: Activity & Venue Performance

### Visual 1: Revenue by Activity Category
```
Create a stacked bar chart showing revenue by activity category. Categories from bookingitems_categories table using category_name field. Values: SUM of total_amount from bookingitems. Sort descending. Title it "Revenue by Activity Type".
```

### Visual 2: Bowling Utilization Gauge
```
Create a gauge visual for bowling lane utilization. Use the utilization_bowling field from bookingitems table. Set target at 80%. Show as percentage. Title it "Bowling Lane Utilization".
```

### Visual 3: Arcade Utilization Gauge
```
Create a gauge visual for arcade utilization. Use utilization_arcade field from bookingitems table. Set target at 70%. Show as percentage. Title it "Arcade Utilization".
```

### Visual 4: Party Room Utilization Gauge
```
Create a gauge visual for party room usage. Use utilization_party_rooms field from bookingitems table. Set target at 85%. Show as percentage. Title it "Party Room Utilization".
```

### Visual 5: Activity Mix Pie Chart
```
Create a pie chart showing activity mix by revenue. Use category_name from bookingitems_categories table. Values: SUM of total_amount. Show data labels with percentages. Title it "Revenue Mix by Activity".
```

### Visual 6: Hourly Booking Heatmap
```
Create a matrix visual showing bookings by day of week and hour. Rows: Day of week (from created_at). Columns: Hour of day (from created_at). Values: COUNT of booking_id. Use conditional formatting with color scale. Title it "Peak Times Heatmap".
```

---

## 👥 PAGE 3: Customer Analytics

### Visual 1: Total Unique Customers Card
```
Create a card visual counting distinct guest_id from bookingitemsguests table. Format with comma separators. Title it "Total Unique Customers".
```

### Visual 2: Repeat Customer Rate Card
```
Create a card visual showing repeat customer percentage. Calculate: (Customers with >1 booking / Total customers) * 100. Format as percentage. Title it "Repeat Customer Rate".
```

### Visual 3: Top Customers Table
```
Create a table visual showing top customers. Columns: guest_name from bookingitemsguests, COUNT of booking_id, SUM of total_amount, most recent created_at date. Sort by total spending descending. Show top 20. Title it "Top 20 Customers".
```

### Visual 4: Customer Acquisition Trend
```
Create an area chart showing new customers over time. X-axis: First booking date by month (MIN of created_at per guest_id). Y-axis: COUNT of distinct guest_id. Title it "New Customer Acquisition".
```

### Visual 5: Customer Lifetime Value Distribution
```
Create a histogram showing customer value distribution. X-axis: Total spending buckets ($0-50, $50-100, $100-200, $200-500, $500+). Y-axis: COUNT of customers. Title it "Customer Value Distribution".
```

### Visual 6: Customer Segmentation Matrix
```
Create a scatter chart for RFM segmentation. X-axis: Recency (days since last booking). Y-axis: Frequency (number of bookings). Bubble size: Monetary value (total spending). Color by segment. Title it "Customer Segmentation (RFM)".
```

---

## 💰 PAGE 4: Financial Deep Dive

### Visual 1: Daily Revenue Trend
```
Create a line and column combo chart. Columns: Daily revenue (SUM of total_amount by created_at date). Line: 7-day moving average. Title it "Daily Revenue with Moving Average".
```

### Visual 2: Revenue by Payment Method
```
Create a stacked column chart showing revenue by payment method over time. X-axis: Month (from created_at). Y-axis: SUM of total_amount. Legend: Payment method field. Title it "Revenue by Payment Method".
```

### Visual 3: Discount Impact Analysis
```
Create a clustered bar chart comparing bookings with and without discounts. Categories: "With Discount" vs "No Discount". Metrics: COUNT of bookings, AVG booking value, Total revenue. Title it "Discount Impact Analysis".
```

### Visual 4: Revenue Forecast
```
Create a line chart with forecast. Historical data: SUM of total_amount by month (created_at). Enable forecast for next 3 months with 95% confidence interval. Title it "3-Month Revenue Forecast".
```

### Visual 5: Monthly Revenue Table
```
Create a matrix visual. Rows: Year (from created_at). Columns: Month (from created_at). Values: SUM of total_amount with conditional formatting. Show YoY % change. Title it "Monthly Revenue Matrix".
```

---

## 📈 PAGE 5: Operational Insights

### Visual 1: Booking Lead Time Distribution
```
Create a column chart showing booking lead time. Calculate: Days between created_at and booking event date. X-axis: Lead time buckets (0-7 days, 8-14, 15-30, 31-60, 61+ days). Y-axis: COUNT of bookings. Title it "Booking Lead Time Distribution".
```

### Visual 2: Cancellation Rate by Category
```
Create a clustered bar chart. Categories: category_name from bookingitems_categories. Metrics: Total bookings, Cancelled bookings, Cancellation rate %. Sort by cancellation rate descending. Title it "Cancellation Analysis by Activity".
```

### Visual 3: Staff Performance Scorecard
```
Create a table visual showing staff performance (if staff_id available in data). Columns: Staff name, Bookings handled, Avg booking value, Customer satisfaction score. Sort by performance. Title it "Staff Performance Scorecard".
```

### Visual 4: Booking Source Analysis
```
Create a pie chart showing booking sources. Categories: Booking source/channel field. Values: COUNT of booking_id. Show percentages. Title it "Booking Sources".
```

### Visual 5: Capacity Utilization Timeline
```
Create a line chart showing overall facility utilization over time. X-axis: Week (from created_at). Y-axis: Average of all utilization fields (bowling, arcade, party rooms). Add target line at 75%. Title it "Overall Utilization Trend".
```

---

## 🎯 PAGE 6: Marketing & Promotions

### Visual 1: Promotion Effectiveness
```
Create a clustered column chart comparing bookings with promotions. Categories: Different promotion types. Metrics: Booking count, Revenue, ROI. Title it "Promotion Performance".
```

### Visual 2: Seasonal Trends
```
Create a ribbon chart showing seasonal patterns. X-axis: Month. Y-axis: Revenue by category. Ribbon colors: Different activity categories. Title it "Seasonal Activity Patterns".
```

### Visual 3: Customer Source Breakdown
```
Create a treemap visual showing customer acquisition sources. Size by customer count. Color by revenue per customer. Title it "Customer Acquisition Channels".
```

---

## 🚨 PAGE 7: Alerts & KPIs

### Visual 1: Key Metrics Dashboard
```
Create a multi-row card visual with the following KPIs:
- Total Revenue (YTD)
- Revenue Growth % (vs prior period)
- Total Bookings
- Average Booking Value
- Customer Count
- Repeat Rate %
- Avg Utilization %
Format with conditional formatting (green if good, red if below target).
```

### Visual 2: Performance vs Targets
```
Create a bullet chart comparing actuals vs targets. Metrics: Revenue, Bookings, New Customers, Utilization %. Show actual value, target, and variance. Title it "Performance vs Goals".
```

### Visual 3: Top 5 Alerts
```
Create a table visual showing top business alerts:
- Low utilization periods (< 50%)
- High cancellation days (> 20%)
- Top spending customers at risk
- Underperforming activities
- Capacity constraints

Title it "Action Items".
```

---

## 🎨 Formatting & Design Tips

After creating all visuals, apply these formatting rules:

1. **Color Scheme**: Use consistent brand colors
   - Primary: #FF6B35 (Orange)
   - Secondary: #004E89 (Blue)
   - Accent: #F7B538 (Yellow)
   - Success: #2ECC71
   - Warning: #E74C3C

2. **Typography**:
   - Page titles: 24pt, Bold
   - Visual titles: 14pt, Semibold
   - Data labels: 10pt

3. **Layout**:
   - Leave 10-15px spacing between visuals
   - Align visuals to grid
   - Group related metrics

4. **Interactions**:
   - Enable cross-filtering between visuals
   - Set KPI cards to not filter other visuals
   - Add bookmarks for different views

5. **Mobile View**:
   - Optimize layout for mobile
   - Stack visuals vertically
   - Increase touch target sizes

---

## 📱 Additional Enhancement Prompts

### Add Slicers
```
Add a date range slicer for created_at field with dropdown calendar. Add slicers for: account_name, status, category_name. Style as tiles with multi-select enabled.
```

### Add Drill-Through
```
Create a drill-through page for detailed booking analysis. Include: All booking details, customer information, line items, payment history, notes. Enable drill-through from any booking visual.
```

### Add Tooltips
```
Create custom tooltips showing: Booking ID, Customer name, Date, Amount, Status, Payment method. Apply to all relevant visuals.
```

### Add Navigation
```
Add navigation buttons at the top of each page linking to: Overview, Activities, Customers, Financial, Operations, Marketing, Alerts. Use icons and consistent styling.
```

---

## 🎉 Final Steps

1. Save the report as "FEC Management Dashboard"
2. Publish to Power BI Service
3. Set up scheduled refresh (daily at 6 AM)
4. Share with stakeholders
5. Pin key visuals to a dashboard
6. Set up mobile app view
7. Configure alerts for key metrics

**Total estimated time to build**: 30-45 minutes with Copilot
**Visuals created**: 40+ professional visualizations
**Pages**: 7 comprehensive views

