# 🎯 START HERE: Using Power BI Copilot to Build Your FEC Dashboard

## ✅ You're Already Set Up!

You have Power BI Service open with:
- Report editor loaded
- Connected to "Business Intelligence Reporting 1.0" semantic model
- All tables available: bookingitems, account_management, bookingitemsguests, etc.

## 📋 Next Steps (Manual - 30 minutes)

### Step 1: Open Copilot

1. Look at the top toolbar in Power BI
2. Find the **Copilot** button (it has a sparkle/AI icon ✨)
3. Click it to open the Copilot pane on the right side

### Step 2: Start Creating Visuals

Copy and paste these prompts **ONE AT A TIME** into the Copilot input box at the bottom of the Copilot pane:

#### Visual 1: Total Revenue Card
```
Create a card visual showing total revenue. Use SUM of total_amount from the bookingitems table. Format as currency with $ symbol. Title it "Total Revenue YTD". Make it large and prominent.
```

**Wait for Copilot to create the visual, then continue...**

#### Visual 2: Total Bookings Card
```
Create a card visual showing count of distinct booking_id from bookingitems table. Title it "Total Bookings". Format with comma separators. Place it next to the revenue card.
```

#### Visual 3: Average Booking Value
```
Create a card visual showing average booking value. Calculate AVERAGE of total_amount from bookingitems table. Format as currency. Title it "Average Booking Value".
```

#### Visual 4: Revenue Trend
```
Create a line chart showing revenue over time. X-axis: created_at from bookingitems table (by month). Y-axis: SUM of total_amount. Add a trend line. Title it "Monthly Revenue Trend". Use a smooth line style.
```

#### Visual 5: Revenue by Account
```
Create a clustered bar chart showing revenue by account. X-axis: account_name from account_management table. Y-axis: SUM of total_amount from bookingitems table. Sort descending by revenue. Title it "Top Accounts by Revenue".
```

### Step 3: Save Your Progress

After every 5-10 visuals:
1. Click "File" → "Save"
2. Name it: "FEC Management Dashboard - [Your Name]"
3. Click "Save"

### Step 4: Continue with More Visuals

See the complete list of 40+ prompts in: **COPILOT-PROMPTS-FEC-DASHBOARD.md**

The full file contains:
- **Page 1**: Executive Overview (7 visuals)
- **Page 2**: Activity & Venue Performance (6 visuals)
- **Page 3**: Customer Analytics (6 visuals)
- **Page 4**: Financial Deep Dive (5 visuals)
- **Page 5**: Operational Insights (5 visuals)
- **Page 6**: Marketing & Promotions (3 visuals)
- **Page 7**: Alerts & KPIs (3 visuals)

## 💡 Pro Tips

1. **Let Copilot Finish**: Wait for each visual to fully render before entering the next prompt
2. **Review & Adjust**: If a visual doesn't look right, ask Copilot to modify it:
   - "Make the card bigger"
   - "Change the color to blue"
   - "Sort by highest to lowest"
3. **Use Natural Language**: Copilot understands plain English! Be specific about:
   - Which table/field to use
   - How to format (currency, percentage, etc.)
   - Visual type (card, chart, table, etc.)
   - Where to place it (next to X, below Y, etc.)
4. **Add Multiple Pages**: When you finish Page 1, say:
   - "Add a new page called 'Activity Performance'"
   - Then continue adding visuals for that page

## 🎨 Formatting Tips (After Creating Visuals)

You can ask Copilot to format things:
```
Format all cards with a shadow effect and rounded corners
```

```
Apply a consistent color scheme: Orange #FF6B35 for revenue, Blue #004E89 for bookings
```

```
Increase font size for all card titles to 16pt
```

## 🚀 Expected Results

After 30-45 minutes, you'll have:
- ✅ 40+ professional visualizations
- ✅ 7 comprehensive dashboard pages
- ✅ Interactive filtering and drill-through
- ✅ Mobile-optimized layout
- ✅ Professional formatting

## 📞 Need Help?

If Copilot doesn't understand a prompt:
1. Try simplifying it (break into smaller steps)
2. Be more specific about table and field names
3. Use examples: "Create a card like the Total Revenue card but for bookings"

## 🎉 What's Next?

After building the dashboard:
1. Publish to Power BI Service
2. Set up automatic refresh
3. Share with your team
4. Pin key visuals to a dashboard
5. Configure mobile view

---

**Ready? Let's build your dashboard! Start with Visual 1 above. 🚀**

