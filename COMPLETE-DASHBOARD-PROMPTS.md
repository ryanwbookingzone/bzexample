# 🎯 Complete FEC Dashboard - All Copilot Prompts

Copy and paste these into Power BI Copilot **ONE AT A TIME**. Wait for each visual to complete before moving to the next.

---

## 📊 PAGE 1: Executive Overview (7 visuals)

### Visual 1: Total Revenue Card
```
Create a card visual showing total revenue using SUM of total_amount from the bookingitems table. Format as currency with $ symbol and title it "Total Revenue YTD". Position it in the top left corner.
```

### Visual 2: Total Bookings Card
```
Create a card showing count of distinct booking_id from bookingitems table. Title it "Total Bookings". Format with comma separators. Place next to Total Revenue.
```

### Visual 3: Average Booking Value Card
```
Create a card showing average booking value using AVERAGE of total_amount from bookingitems. Format as currency. Title it "Avg Booking Value". Place next to Total Bookings.
```

### Visual 4: Active Customers Card
```
Create a card showing count of distinct guest_id from bookingitemsguests table. Title it "Active Customers". Format with comma separators. Place next to Avg Booking Value.
```

### Visual 5: Revenue Trend Line Chart
```
Create a line chart showing revenue over time. X-axis is created_at from bookingitems, Y-axis is SUM of total_amount. Title "Revenue Trend". Make it wide below the cards.
```

### Visual 6: Revenue by Account Bar Chart
```
Create a horizontal bar chart of revenue by account. Use account_name from account_management and SUM of total_amount from bookingitems. Title "Revenue by Account". Sort descending. Place bottom left.
```

### Visual 7: Booking Status Donut Chart
```
Create a donut chart showing booking distribution by status from bookingitems table. Title "Bookings by Status". Use colors: green for completed, yellow for pending, red for cancelled. Place bottom right.
```

**🎉 PAGE 1 COMPLETE! Now click "+ New Page" button at the bottom to add Page 2.**

---

## 📊 PAGE 2: Activity & Venue Performance (6 visuals)

### Visual 1: Revenue by Category Bar Chart
```
Create a bar chart showing revenue by activity category. Use category_name from bookingitems_categories and SUM of total_amount from bookingitems. Title "Revenue by Activity Category". Sort descending by revenue.
```

### Visual 2: Top Activities Table
```
Create a table showing top activities. Include category_name, count of bookings, total revenue from bookingitems. Title "Top Activities by Bookings". Sort by booking count descending. Show top 10.
```

### Visual 3: Bowling Utilization Gauge
```
Create a gauge showing bowling alley utilization rate. Calculate as (actual bookings / capacity) * 100. Use booking data filtered for bowling category. Title "Bowling Utilization %". Set target at 80%.
```

### Visual 4: Activity Mix Pie Chart
```
Create a pie chart showing mix of activities. Use category_name from bookingitems_categories with count of bookings. Title "Activity Mix". Show percentages.
```

### Visual 5: Peak Hours Heatmap
```
Create a matrix showing bookings by day of week (rows) and hour of day (columns). Use created_at from bookingitems. Title "Peak Hours Heatmap". Use color gradient from light to dark.
```

### Visual 6: Activity Trends Line Chart
```
Create a line chart with multiple lines showing booking trends by category over time. X-axis is date, Y-axis is booking count, separate line for each category. Title "Activity Trends Over Time".
```

**🎉 PAGE 2 COMPLETE! Click "+ New Page" for Page 3.**

---

## 📊 PAGE 3: Customer Analytics (6 visuals)

### Visual 1: Customer Lifetime Value Card
```
Create a card showing total customer lifetime value. Calculate as SUM of total_amount from bookingitems divided by distinct count of guest_id. Format as currency. Title "Avg Customer LTV".
```

### Visual 2: New vs Returning Donut
```
Create a donut chart showing new vs returning customers. Segment customers based on booking count (1 booking = new, 2+ = returning). Title "New vs Returning Customers".
```

### Visual 3: Top Customers Bar Chart
```
Create a horizontal bar chart of top 20 customers by revenue. Use guest_name from bookingitemsguests and SUM of total_amount. Title "Top 20 Customers by Revenue". Sort descending.
```

### Visual 4: Customer Segmentation Scatter
```
Create a scatter plot with booking frequency on X-axis and average booking value on Y-axis. Each point is a customer. Title "Customer Segmentation". Add quadrant labels.
```

### Visual 5: Customer Cohort Matrix
```
Create a matrix showing customer cohorts. Rows are acquisition month, columns are months since acquisition, values are retained customer count. Title "Customer Cohort Analysis".
```

### Visual 6: Customer Acquisition Line Chart
```
Create a line chart showing new customers acquired each month. Use first booking date per customer. Title "Customer Acquisition Trend".
```

**🎉 PAGE 3 COMPLETE! Click "+ New Page" for Page 4.**

---

## 📊 PAGE 4: Financial Deep Dive (5 visuals)

### Visual 1: Revenue vs Cost Clustered Bar
```
Create a clustered bar chart comparing revenue and cost by category. Use category_name, SUM of total_amount for revenue, SUM of costs for expenses. Title "Revenue vs Cost by Category".
```

### Visual 2: Payment Method Pie Chart
```
Create a pie chart showing distribution of payment methods. Use payment_method from bookingitems with booking count. Title "Payment Method Mix".
```

### Visual 3: Deposit vs Final Stacked Bar
```
Create a stacked bar chart showing deposit vs final payment amounts over time. Group by month. Title "Deposit vs Final Payment Trends".
```

### Visual 4: Revenue by Payment Status Funnel
```
Create a funnel chart showing revenue flow by payment status. Stages: Pending → Partial → Complete. Use payment_status and total_amount. Title "Revenue by Payment Status".
```

### Visual 5: Transaction Value Table
```
Create a table showing average transaction value by category. Include category_name, avg booking value, total revenue, booking count. Title "Avg Transaction by Category". Sort by avg value descending.
```

**🎉 PAGE 4 COMPLETE! Click "+ New Page" for Page 5.**

---

## 📊 PAGE 5: Operational Insights (5 visuals)

### Visual 1: Bookings by Day Column Chart
```
Create a column chart showing booking count by day of week. Use created_at from bookingitems. Title "Bookings by Day of Week". Order Monday to Sunday.
```

### Visual 2: Bookings by Hour Area Chart
```
Create an area chart showing booking count by hour of day (0-23). Use created_at hour component. Title "Bookings by Hour". Show business hours (8am-10pm) prominently.
```

### Visual 3: Lead Time Histogram
```
Create a histogram showing distribution of booking lead time (days between booking created and event date). Use bins: 0-7, 8-14, 15-30, 31-60, 61+ days. Title "Booking Lead Time Distribution".
```

### Visual 4: Booking Source Tree Map
```
Create a tree map showing booking volume by source/channel. Use booking_source if available, or referral field. Size by booking count. Title "Booking Source Analysis".
```

### Visual 5: Staff Performance Table
```
Create a table showing staff performance metrics. Include staff name, bookings handled, total revenue generated, average customer rating. Title "Staff Performance Dashboard". Sort by revenue descending.
```

**🎉 PAGE 5 COMPLETE! Click "+ New Page" for Page 6.**

---

## 📊 PAGE 6: Marketing & Promotions (3 visuals)

### Visual 1: Promotion Effectiveness Cards
```
Create three cards showing: 1) Total promotion bookings (count where promotion applied), 2) Promotion revenue (SUM where promotion applied), 3) Average discount given. Title "Promotion Impact".
```

### Visual 2: Discount Impact Scatter
```
Create a scatter chart with discount % on X-axis and booking value on Y-axis. Each point is a booking. Title "Discount Impact on Booking Value". Add trend line.
```

### Visual 3: Referral Source Bar Chart
```
Create a bar chart showing revenue by referral source. Use referral_source and SUM of total_amount. Title "Revenue by Referral Source". Sort descending.
```

**🎉 PAGE 6 COMPLETE! Click "+ New Page" for Page 7 (final page).**

---

## 📊 PAGE 7: Alerts & KPIs (3 visuals)

### Visual 1: Low Utilization Warning Card
```
Create a card showing count of time slots with utilization below 50%. Use conditional formatting: red if >10, yellow if 5-10, green if <5. Title "Low Utilization Slots".
```

### Visual 2: High Cancellation Rate Card
```
Create a card showing cancellation rate as percentage. Calculate as (cancelled bookings / total bookings) * 100. Use conditional formatting: red if >15%, yellow if 10-15%, green if <10%. Title "Cancellation Rate".
```

### Visual 3: Revenue Target Gauge
```
Create a gauge showing current month revenue vs target. Set monthly target at $50,000. Show actual revenue against target. Title "Monthly Revenue vs Target". Use green for on-track, yellow for 80-100%, red for <80%.
```

**🎉🎉🎉 ALL 7 PAGES COMPLETE! 40+ VISUALS CREATED!**

---

## 🎨 Final Touches

After all visuals are created, ask Copilot:

```
Apply a consistent color theme to all visuals. Use blue for primary metrics, green for positive trends, red for alerts. Ensure all cards have the same size and alignment. Add page navigation buttons for easy access between pages.
```

```
Add filters at the top of Page 1 for: Date Range (last 7 days / 30 days / 90 days / year), Account Selection, Activity Category. Make these sync across all pages.
```

```
Set up automatic data refresh to run every hour. Enable export to PowerPoint and PDF. Add a last refreshed timestamp to each page footer.
```

---

## 🚀 You're Done!

Your complete FEC Management Dashboard is now built with:
- **7 Pages** of comprehensive analytics
- **40+ Visuals** covering all aspects of the business
- **Real-time data** from your semantic model
- **Professional formatting** and design

**Save your report now!** Click File → Save As → Name it "FEC Management Dashboard v1.0"

🎉 **CONGRATULATIONS!** 🎉

