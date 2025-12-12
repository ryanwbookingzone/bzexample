# ⚡ SUPER QUICK DASHBOARD BUILD GUIDE

## ✅ **Data Model is READY!**

All measures and calculated columns have been created. Now let's build the visuals in **2 minutes**!

---

## 📊 **Page 1: Overview** (2 minutes)

### **Step 1: Add 4 KPI Cards** (1 minute)

**Card 1: Total Revenue**
1. Click **Visualizations** panel → **Card** icon (single number)
2. Drag **Total Revenue** from Fields panel → to "Fields" well
3. Click on the card → **Format** (paint roller icon)
4. Expand **Callout value** → Set font size to **45**
5. Change color to **Green** (#107C10)
6. Expand **Category label** → Turn **ON** → Type "Revenue"
7. Resize card to **280px wide × 150px tall**
8. Position at **X: 20px, Y: 20px** (top-left)

**Card 2: Total Bookings**
1. Add another **Card** visual
2. Drag **Total Bookings** → to "Fields"
3. Format: Font 45, **Blue** (#0078D4)
4. Label: "Bookings"
5. Position at **X: 320px, Y: 20px**

**Card 3: Completion Rate**
1. Add another **Card**
2. Drag **Completion Rate** → to "Fields"
3. Format: Font 45, **Amber** (#FFB900)
4. Label: "Completion Rate"
5. Position at **X: 620px, Y: 20px**

**Card 4: Total Guests**
1. Add another **Card**
2. Drag **Total Guests** → to "Fields"
3. Format: Font 45, **Cyan** (#00B7C3)
4. Label: "Total Guests"
5. Position at **X: 920px, Y: 20px**

---

### **Step 2: Add Bar Chart** (30 seconds)

1. Click **Clustered bar chart** icon
2. Drag **VenueType** → to "Y-axis"
3. Drag **Total Revenue** → to "X-axis"
4. Resize to **600px × 480px**
5. Position at **X: 20px, Y: 200px** (below KPI cards)
6. Format → **Data colors** → Set to **Green** (#107C10)
7. **Title** → Type "Revenue by Venue Type" → Font 16

---

### **Step 3: Add Column Chart** (30 seconds)

1. Click **Clustered column chart** icon
2. Drag **DayOfWeek** → to "X-axis"
3. Drag **Total Bookings** → to "Y-axis"
4. Resize to **600px × 480px**
5. Position at **X: 640px, Y: 200px** (next to bar chart)
6. Format → **Data colors** → Set to **Blue** (#0078D4)
7. **Title** → Type "Bookings by Day of Week" → Font 16

---

## 🎨 **Apply Theme** (Optional - 30 seconds)

1. Go to **View** ribbon → **Themes** dropdown
2. Click **Browse for themes**
3. Navigate to: `C:\Users\ryanw\Downloads\bookingzone\powerbi-themes\`
4. Select: **operational-dashboard-theme.json**
5. Click **Open**
6. Theme applied! All visuals will use green/blue/amber colors

---

## 💾 **Save As PBIP** (30 seconds)

1. Click **File** → **Save As**
2. At the bottom of dialog, change **"Save as type"** to **"Power BI Project Files (*.pbip)"**
3. Name: **Entertainment_Venue_Dashboard**
4. Click **Save**
5. Power BI will create the full PBIP folder structure!

---

## 🎯 **Expected Result:**

```
┌────────────────────────────────────────────────────────┐
│  [$9,150]    [25]       [88%]      [313]              │
│  Revenue   Bookings   Complete   Guests               │
│   GREEN      BLUE      AMBER      CYAN                │
├────────────────────────────────────────────────────────┤
│                                                        │
│  [═══════════] Revenue by Venue                       │
│  [═══════════]                                        │
│  [═════════  ]    (Green bars)                        │
│                                                        │
│           [▃▅█▆▄▅▇] Bookings by Day                   │
│           (Blue columns)                               │
└────────────────────────────────────────────────────────┘
```

---

## ✅ **Quick Verification:**

- ✅ 4 large KPI cards at top (green/blue/amber/cyan)
- ✅ Bar chart showing venue revenue (horizontal bars)
- ✅ Column chart showing bookings by day (vertical columns)
- ✅ All numbers should populate (not blank!)
- ✅ Theme colors applied (professional look)

---

## 🚀 **Total Time: 2-3 minutes!**

The data model is 100% ready (measures + calculated columns created by AI). You're just dragging fields to create the visuals!

---

## 🎁 **Bonus: Add More Pages**

**Want to add Page 2 (Revenue Analysis)?**

1. Click **"+"** button at bottom (new page)
2. Rename to "Revenue Analysis"
3. Add **Line chart**: BookingDate (X) × Total Revenue (Y)
4. Add **Donut chart**: VenueType × Total Revenue
5. Add **Table**: VenueType, Total Revenue, Total Bookings, Average Revenue

**Want to add Page 3 (Detailed Data)?**

1. Add new page, rename to "Venue Performance"
2. Add **Table** visual
3. Drag ALL columns: BookingDate, VenueType, PartySize, Revenue, Duration, Status

---

## 💡 **Tips:**

- **Resize visuals:** Click visual → drag corner handles
- **Move visuals:** Click visual → drag from center
- **Format visuals:** Click visual → Format panel (paint roller icon)
- **Change colors:** Format → Data colors → Pick color
- **Edit titles:** Format → Title → Turn ON → Type text

---

## 🎉 **YOU'RE DONE!**

**The hard part (data model) is already done by AI. You're just arranging the visuals!**

Enjoy your dashboard! 🚀

