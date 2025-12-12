# Power BI UI/UX Design Guidelines
## Entertainment Industry - Multi-Location Operations

---

## 📋 Table of Contents
1. [Theme Selection Guide](#theme-selection-guide)
2. [Layout Best Practices](#layout-best-practices)
3. [Visual Hierarchy](#visual-hierarchy)
4. [Color Psychology & Usage](#color-psychology--usage)
5. [Typography Standards](#typography-standards)
6. [Report Types & Templates](#report-types--templates)
7. [Mobile Optimization](#mobile-optimization)
8. [Accessibility Standards](#accessibility-standards)
9. [Performance Optimization](#performance-optimization)

---

## 🎨 Theme Selection Guide

### When to Use Each Theme:

#### **1. Entertainment Professional Theme**
- **Use For:** Executive dashboards, corporate reporting, stakeholder presentations
- **Characteristics:** Clean, professional, balanced contrast
- **Best For:** Monthly/quarterly reviews, board presentations, strategic planning
- **File:** `entertainment-professional-theme.json`

#### **2. Operational Dashboard Theme**
- **Use For:** Daily reporting, end-of-day summaries, cash reporting
- **Characteristics:** High contrast, large fonts, bold colors
- **Best For:** Quick-scan operations, staff-facing dashboards, real-time monitoring
- **File:** `operational-dashboard-theme.json`

#### **3. Mobile Guest List Theme**
- **Use For:** Guest check-in, RSVP lists, party management
- **Characteristics:** Touch-optimized, simplified layout, large tap targets
- **Best For:** Tablet/mobile access, front-desk operations, event coordination
- **File:** `mobile-guest-list-theme.json`

---

## 📐 Layout Best Practices

### F-Pattern Reading Flow
Users scan content in an F-shaped pattern. Optimize your layout accordingly:

```
┌─────────────────────────────────────┐
│ [Logo/Title]  [KPI 1] [KPI 2] [KPI 3] [KPI 4] │  ← Top priority
├─────────────────────────────────────┤
│ [Main Chart - 60% width] │ [Side Chart] │  ← Primary content
│                          │           │
│                          │ [Side KPI]│
├─────────────────────────────────────┤
│ [Secondary Chart]  [Table/Details] │  ← Supporting details
└─────────────────────────────────────┘
```

### Grid System
**1280px x 720px canvas** (standard Power BI desktop)
- **4-column KPI row:** 300px width each, 20px spacing
- **2-column charts:** 620px each, 40px gap
- **3-column layout:** 400px each, 40px gaps
- **Margins:** 20px top/bottom/left/right

### Recommended Page Dimensions
- **Desktop:** 1280x720 (16:9)
- **Mobile:** 1280x720 (Power BI handles responsive)
- **Print:** 11" x 8.5" (landscape orientation)

---

## 🎯 Visual Hierarchy

### Priority Levels

#### **Level 1: Critical Metrics (Top 20%)**
- **Daily revenue/bookings**
- **Current day totals**
- **Alert indicators**
- **Visual Style:** Large KPI cards, 48-64pt fonts, bold colors

#### **Level 2: Trend Analysis (Middle 40%)**
- **Daily/weekly trends**
- **Comparison charts**
- **Top performers**
- **Visual Style:** Line/bar charts, standard sizing, clear labels

#### **Level 3: Detailed Data (Bottom 40%)**
- **Transaction lists**
- **Detailed breakdowns**
- **Supporting information**
- **Visual Style:** Tables, small multiples, compact layouts

---

## 🌈 Color Psychology & Usage

### Color Meanings in Operations

#### **Green (#107C10, #00CC6A)**
- **Use For:** Revenue, bookings, attendance, positive variance
- **Example:** "Daily Revenue: $12,450" in green

#### **Blue (#0078D4, #50E6FF)**
- **Use For:** Neutral metrics, informational cards, navigation
- **Example:** "Total Parties: 15" in blue

#### **Yellow/Amber (#FFB900)**
- **Use For:** Warnings, approaching limits, attention needed
- **Example:** "Low inventory: 5 items" in yellow

#### **Red (#E74856, #D13438)**
- **Use For:** Errors, negative variance, critical issues
- **Example:** "Cancellations: 3" in red

### Data Color Palette Usage
```
Category 1: #0078D4 (Blue) - Main product line
Category 2: #50E6FF (Cyan) - Add-ons
Category 3: #00B7C3 (Teal) - Food & beverage
Category 4: #FFB900 (Gold) - Memberships
Category 5: #E74856 (Red) - Special events
Category 6: #8764B8 (Purple) - Corporate bookings
Category 7: #00CC6A (Green) - Walk-ins
Category 8: #FF8C00 (Orange) - Online bookings
```

---

## 📝 Typography Standards

### Font Hierarchy

#### **Professional Theme**
- **Callout:** 48pt Segoe UI (KPI values)
- **Title:** 20pt Segoe UI Semibold (chart titles)
- **Header:** 14pt Segoe UI Semibold (section headers)
- **Label:** 11pt Segoe UI (axis labels, legends)

#### **Operational Theme**
- **Callout:** 64pt Segoe UI Bold (KPI values)
- **Title:** 24pt Segoe UI Bold (chart titles)
- **Header:** 16pt Segoe UI Semibold (section headers)
- **Label:** 13pt Segoe UI (axis labels, legends)

#### **Mobile Theme**
- **Callout:** 56pt Segoe UI Bold (KPI values)
- **Title:** 22pt Segoe UI Bold (chart titles)
- **Header:** 18pt Segoe UI Semibold (section headers)
- **Label:** 15pt Segoe UI (axis labels, legends)

### Font Best Practices
✅ **DO:**
- Use Segoe UI family (Microsoft standard)
- Limit to 2-3 font sizes per page
- Use bold for emphasis, not color
- Ensure minimum 11pt for readability

❌ **DON'T:**
- Mix multiple font families
- Use all caps except for short labels
- Use italic fonts (hard to read)
- Go below 10pt font size

---

## 📊 Report Types & Templates

### 1. Daily Reporting Template

**Purpose:** End-of-day summary for managers
**Update Frequency:** Real-time / Hourly
**Key Metrics:**
- Total revenue (today vs yesterday vs last week)
- Booking count
- Average party size
- Add-ons sold
- Tips collected
- Cancellations

**Layout:**
```
┌───────────────────────────────────────────────┐
│ [Revenue] [Bookings] [Avg Party] [Add-ons]    │
├───────────────────────────────────────────────┤
│ [Revenue Trend - Line Chart]     │ [Top      │
│                                   │  Add-ons] │
│ [Bookings by Hour - Bar Chart]   │           │
├───────────────────────────────────────────────┤
│ [Today's Bookings - Table]                    │
└───────────────────────────────────────────────┘
```

**Theme:** Operational Dashboard (high contrast)

---

### 2. Party Summary Template

**Purpose:** Event coordination and tracking
**Update Frequency:** Real-time
**Key Metrics:**
- Party list (today/upcoming)
- Guest count (actual vs expected)
- Food orders
- Add-ons selected
- Party host assignments

**Layout:**
```
┌───────────────────────────────────────────────┐
│ [Today's Parties] [Total Guests] [Revenue]    │
├───────────────────────────────────────────────┤
│ [Party List - Table with Status Colors]       │
│ - Time | Party Name | Guests | Status | Host │
│                                                │
│                                                │
├───────────────────────────────────────────────┤
│ [Upcoming (Next 7 Days) - Calendar View]      │
└───────────────────────────────────────────────┘
```

**Theme:** Professional (for printing) or Mobile (for tablets)

---

### 3. Corporate/Executive Dashboard

**Purpose:** High-level strategic overview
**Update Frequency:** Daily/Weekly
**Key Metrics:**
- Revenue by location
- YoY growth
- Top/bottom performers
- Booking trends
- Member retention

**Layout:**
```
┌───────────────────────────────────────────────┐
│ [Total Revenue] [YoY Growth %] [Locations]    │
├───────────────────────────────────────────────┤
│ [Revenue by Location - Map or Bar Chart]      │
│                                                │
│ [Revenue Trend - Line Chart with Forecast]    │
├───────────────────────────────────────────────┤
│ [Top Locations]  │ [Performance Scorecard]    │
└───────────────────────────────────────────────┘
```

**Theme:** Entertainment Professional

---

### 4. Guest List/Check-in Template

**Purpose:** Front desk operations
**Update Frequency:** Real-time
**Key Metrics:**
- Today's guests
- Check-in status
- Party start times
- Special requests

**Layout:**
```
┌───────────────────────────────────────────────┐
│ [Expected Guests] [Checked In] [Pending]      │
├───────────────────────────────────────────────┤
│ [Guest List - Large Font Table]               │
│ [Search Box - Prominent]                      │
│                                                │
│ ☑ Smith Party - 6:00 PM - 12 guests          │
│ ☐ Johnson Party - 6:30 PM - 8 guests         │
│ ☑ Williams Party - 7:00 PM - 15 guests       │
│                                                │
└───────────────────────────────────────────────┘
```

**Theme:** Mobile Guest List (touch-optimized)

---

## 📱 Mobile Optimization

### Mobile Layout Rules

#### **1. Simplify Visuals**
- Maximum 2 visuals per mobile page
- Use stacked layouts (vertical)
- Remove legends if possible (use data labels)

#### **2. Touch Targets**
- Minimum 44x44 pixels for interactive elements
- Add 8-12px padding around touch areas
- Use larger slicers (dropdown or list style)

#### **3. Font Scaling**
- Minimum 15pt for body text
- Minimum 18pt for headers
- 44-56pt for KPI values

#### **4. Conditional Visibility**
- Hide detailed charts on mobile
- Show summary cards only
- Use bookmarks for drill-through

### Mobile Page Layout Example
```
┌──────────────┐
│  [KPI Card]  │  ← Full width, large font
├──────────────┤
│  [KPI Card]  │
├──────────────┤
│ [Simple Chart]│  ← Column or bar only
│              │
├──────────────┤
│ [Filter]     │  ← Dropdown style
└──────────────┘
```

---

## ♿ Accessibility Standards (WCAG 2.1 AA)

### Color Contrast Requirements
- **Normal text:** Minimum 4.5:1 contrast ratio
- **Large text (18pt+):** Minimum 3:1 contrast ratio
- **UI components:** Minimum 3:1 contrast ratio

### All Themes Meet These Standards:
✅ White background (#FFFFFF) + Black text (#000000) = 21:1 (Excellent)
✅ Light gray background (#F3F2F1) + Black text (#000000) = 18.7:1 (Excellent)
✅ Blue background (#0078D4) + White text (#FFFFFF) = 4.59:1 (Pass)
✅ Green background (#107C10) + White text (#FFFFFF) = 4.83:1 (Pass)

### Alt Text Best Practices
- **Every visual needs alt text:**
  - "Revenue trend showing 15% increase over last week"
  - "Table listing today's 12 party bookings"
  - "Bar chart comparing add-on sales by category"

### Screen Reader Considerations
- Use proper tab order (top-to-bottom, left-to-right)
- Add descriptive names to all visuals
- Include context in titles ("Daily Revenue - $12,450" not just "$12,450")

---

## ⚡ Performance Optimization

### Visual Count Limits
- **Desktop:** Maximum 20-25 visuals per page
- **Mobile:** Maximum 5-8 visuals per page
- **Your Reports:** Most have 0 visuals (API limitation), but aim for 12-15 per page

### Data Loading Best Practices
1. **Use Import Mode** (not DirectQuery) for daily reports
2. **Filter at Source** - use WHERE clauses in SQL queries
3. **Aggregate Early** - pre-calculate totals in data model
4. **Limit Historical Data** - keep only last 2-3 years
5. **Use Incremental Refresh** - update only recent data

### Visual Performance Tips
- Limit tables to 100-500 rows visible at once
- Use pagination for longer lists
- Avoid complex custom visuals
- Use native Power BI visuals when possible
- Turn off tooltips for tables (they slow rendering)

---

## 🎓 Quick Reference Checklist

### Before Publishing Any Report:

#### ✅ **Design**
- [ ] Theme applied consistently
- [ ] F-pattern layout followed
- [ ] Visual hierarchy clear
- [ ] Color meanings consistent
- [ ] Fonts meet size requirements

#### ✅ **Content**
- [ ] All visuals have titles
- [ ] Alt text added to every visual
- [ ] KPIs clearly labeled
- [ ] Units shown ($, %, #)
- [ ] Date ranges visible

#### ✅ **Mobile**
- [ ] Mobile layout created
- [ ] Touch targets adequate
- [ ] Fonts scaled appropriately
- [ ] Tested on tablet/phone

#### ✅ **Performance**
- [ ] Less than 25 visuals per page
- [ ] Load time under 5 seconds
- [ ] Data filtered appropriately
- [ ] No unnecessary calculated columns

#### ✅ **Accessibility**
- [ ] Contrast ratios meet WCAG AA
- [ ] Tab order logical
- [ ] All visuals have alt text
- [ ] Tested with screen reader

---

## 📞 Support & Resources

### Official Microsoft Resources
- [Power BI Theming Documentation](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)
- [Report Design Best Practices](https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips)
- [Mobile Layout Guide](https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-create-mobile-optimized-report)

### Recommended Tools
- **Theme Generator:** [PowerUI.com](https://www.powerui.com/)
- **Color Contrast Checker:** [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- **Icon Library:** [Flaticon](https://www.flaticon.com/) or [Font Awesome](https://fontawesome.com/)

---

**Version:** 1.0  
**Last Updated:** November 26, 2025  
**Created For:** Multi-Location Entertainment Business (Bowling, Skating, Laser Tag, Escape Rooms)  
**Theme Package:** Entertainment Industry Professional Suite

