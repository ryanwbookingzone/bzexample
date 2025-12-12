/**
 * FEC Dashboard Builder - Direct Browser Automation
 * 
 * NO TMDL. NO PBIP. NO DESKTOP.
 * Just pure browser automation building visuals directly in Power BI Service.
 */

import * as fs from 'fs/promises';

interface VisualSpec {
    page: string;
    type: string;
    title: string;
    description: string;
    fields: {
        axis?: string[];
        values?: string[];
        legend?: string[];
    };
}

const FEC_DASHBOARD_SPEC: VisualSpec[] = [
    // PAGE 1: EXECUTIVE OVERVIEW
    {
        page: 'Executive Overview',
        type: 'card',
        title: 'Total Revenue',
        description: 'Sum of all booking revenue',
        fields: {
            values: ['bookingitems.total_amount']
        }
    },
    {
        page: 'Executive Overview',
        type: 'card',
        title: 'Total Bookings',
        description: 'Count of distinct bookings',
        fields: {
            values: ['bookingitems.id (Count Distinct)']
        }
    },
    {
        page: 'Executive Overview',
        type: 'card',
        title: 'Average Booking Value',
        description: 'Average revenue per booking',
        fields: {
            values: ['bookingitems.total_amount (Average)']
        }
    },
    {
        page: 'Executive Overview',
        type: 'lineChart',
        title: 'Revenue Trend',
        description: 'Revenue over time',
        fields: {
            axis: ['bookingitems.created_at'],
            values: ['bookingitems.total_amount']
        }
    },
    {
        page: 'Executive Overview',
        type: 'barChart',
        title: 'Revenue by Location',
        description: 'Revenue by account/venue',
        fields: {
            axis: ['account_management.name'],
            values: ['bookingitems.total_amount']
        }
    },
    
    // PAGE 2: BOOKING ANALYTICS
    {
        page: 'Booking Analytics',
        type: 'columnChart',
        title: 'Bookings by Day',
        description: 'Booking count by day of week',
        fields: {
            axis: ['bookingitems.created_at (Day of Week)'],
            values: ['bookingitems.id (Count)']
        }
    },
    {
        page: 'Booking Analytics',
        type: 'lineChart',
        title: 'Bookings by Hour',
        description: 'Booking count by hour',
        fields: {
            axis: ['bookingitems.created_at (Hour)'],
            values: ['bookingitems.id (Count)']
        }
    },
    {
        page: 'Booking Analytics',
        type: 'donutChart',
        title: 'Booking Status',
        description: 'Distribution by status',
        fields: {
            legend: ['bookingitems.status'],
            values: ['bookingitems.id (Count)']
        }
    },
    {
        page: 'Booking Analytics',
        type: 'funnelChart',
        title: 'Booking Source',
        description: 'Distribution by source',
        fields: {
            legend: ['bookingitems.source'],
            values: ['bookingitems.id (Count)']
        }
    },
    
    // PAGE 3: CUSTOMER INSIGHTS
    {
        page: 'Customer Insights',
        type: 'table',
        title: 'Top Customers',
        description: 'Top 20 customers by revenue',
        fields: {
            values: [
                'bookingitemsguests.guest_id',
                'bookingitems.total_amount',
                'bookingitems.id (Count)',
                'bookingitems.created_at (Max)'
            ]
        }
    },
    {
        page: 'Customer Insights',
        type: 'columnChart',
        title: 'Party Size Distribution',
        description: 'Distribution of party sizes',
        fields: {
            axis: ['bookingitemsguests.guest_count'],
            values: ['bookingitems.id (Count)']
        }
    },
    
    // PAGE 4: ACTIVITY PERFORMANCE
    {
        page: 'Activity Performance',
        type: 'treemap',
        title: 'Revenue by Category',
        description: 'Revenue breakdown by activity category',
        fields: {
            legend: ['bookingitems_categories.name'],
            values: ['bookingitems.total_amount']
        }
    },
    {
        page: 'Activity Performance',
        type: 'matrix',
        title: 'Activity Frequency',
        description: 'Booking count by activity and day',
        fields: {
            values: ['bookingitems.id (Count)']
        }
    }
];

async function generateBrowserAutomationGuide() {
    console.log('🎯 Generating Browser Automation Guide...\n');
    
    let guide = `# 🚀 FEC Dashboard - Direct Browser Automation Guide

## ✅ NO TMDL! NO PBIP! NO DESKTOP!

Build your dashboard **directly in Power BI Service** using the browser you already have open!

---

## 📋 **Step-by-Step Instructions:**

### **STEP 1: Create New Report** ✅ (Already logged in!)

We're already in your workspace. Now let's create the report:

1. Click "New" → "Report" 
2. Select dataset: "Business Intelligence Reporting 1.0"
3. Wait for report editor to load

---

## 📊 **BUILDING THE DASHBOARD:**

`;

    let currentPage = '';
    let visualNumber = 0;
    
    for (const visual of FEC_DASHBOARD_SPEC) {
        if (visual.page !== currentPage) {
            currentPage = visual.page;
            visualNumber = 1;
            guide += `\n### **PAGE ${FEC_DASHBOARD_SPEC.filter(v => v.page === currentPage).length > 0 ? FEC_DASHBOARD_SPEC.indexOf(visual) / 4 + 1 : ''}: ${visual.page.toUpperCase()}**\n\n`;
            
            if (visual.page !== 'Executive Overview') {
                guide += `**First, create a new page:**
- Click "+" at bottom to add new page
- Rename page to "${visual.page}"

`;
            }
        }
        
        guide += `#### **Visual ${visualNumber}: ${visual.title}** (${visual.type})\n\n`;
        guide += `**Description:** ${visual.description}\n\n`;
        guide += `**Steps:**\n`;
        guide += `1. Click on canvas to add new visual\n`;
        guide += `2. Click "${getVisualIcon(visual.type)}" in Visualizations pane\n`;
        
        if (visual.fields.axis) {
            guide += `3. Drag these fields to **Axis/X-axis**:\n`;
            visual.fields.axis.forEach(field => {
                guide += `   - ${field}\n`;
            });
        }
        
        if (visual.fields.values) {
            guide += `${visual.fields.axis ? '4' : '3'}. Drag these fields to **Values/Y-axis**:\n`;
            visual.fields.values.forEach(field => {
                guide += `   - ${field}\n`;
            });
        }
        
        if (visual.fields.legend) {
            guide += `${visual.fields.axis ? '5' : '4'}. Drag these fields to **Legend**:\n`;
            visual.fields.legend.forEach(field => {
                guide += `   - ${field}\n`;
            });
        }
        
        guide += `${getNextStep(visual.fields)}. Format:\n`;
        guide += `   - Title: "${visual.title}"\n`;
        guide += `   - Data labels: ON\n`;
        guide += `   - Colors: Blue (#00A4EF) for primary\n\n`;
        
        visualNumber++;
    }
    
    guide += `\n---

## 🎨 **FORMATTING TIPS:**

### **Color Scheme:**
- **Primary**: #00A4EF (Blue) - Use for main metrics
- **Accent**: #FF6B35 (Orange) - Use for alerts/urgency
- **Success**: #28A745 (Green) - Use for positive metrics
- **Warning**: #FFC107 (Yellow) - Use for caution
- **Danger**: #DC3545 (Red) - Use for issues

### **Typography:**
- **Title Font**: Segoe UI Bold, 14pt
- **Data Labels**: Segoe UI, 10pt
- **Axis Labels**: Segoe UI, 9pt

### **Layout:**
- Enable gridlines for alignment
- Use 16:9 canvas ratio
- Leave margins around visuals
- Group related visuals together

---

## ⚡ **QUICK TIPS:**

### **Speed Up Building:**
1. **Use Ctrl+C/Ctrl+V** to duplicate visuals
2. **Use Format Painter** to copy formatting
3. **Save frequently** (Ctrl+S)
4. **Test as you build** - Click visuals to verify data

### **Common Issues:**
- **No data showing?** → Check dataset is refreshed
- **Wrong aggregation?** → Click field dropdown, change to SUM/COUNT/AVG
- **Visual too small?** → Drag corners to resize
- **Can't find field?** → Use search box in Fields pane

---

## 🚀 **AUTOMATION WITH BROWSER MCP:**

Want to automate this? Use these Browser MCP commands:

\`\`\`typescript
// Navigate to create report
await mcp_cursor-ide-browser_browser_navigate({
    url: "https://app.powerbi.com/groups/b88be397-d95c-4c0b-8d9e-bde07eaf70bd/reports/create?datasetId=a2bc7733-838a-42a5-982d-817a994b3038"
});

// Take screenshots at each step
await mcp_cursor-ide-browser_browser_take_screenshot({
    filename: "step1_report_editor.png"
});

// Click to add visual
await mcp_cursor-ide-browser_browser_click({
    element: "Card visual icon",
    ref: "ref-from-snapshot"
});

// And so on...
\`\`\`

---

## ✅ **SUCCESS CHECKLIST:**

- [ ] Created report with "Business Intelligence Reporting 1.0" dataset
- [ ] Built Page 1: Executive Overview (5 visuals)
- [ ] Built Page 2: Booking Analytics (4 visuals)
- [ ] Built Page 3: Customer Insights (2 visuals)
- [ ] Built Page 4: Activity Performance (2 visuals)
- [ ] Formatted all visuals with consistent colors
- [ ] Added titles and data labels
- [ ] Tested cross-filtering between visuals
- [ ] Saved report with name "FEC Management Dashboard"
- [ ] Published to Power BI Service

---

## 🎉 **YOU'RE DONE!**

**Total Time:** ~30-40 minutes to build manually
**Result:** Production-ready dashboard directly in Power BI Service!

No TMDL files, no Power BI Desktop, no import issues - just pure browser-based building! 🚀

`;

    await fs.writeFile('BUILD-IN-BROWSER-GUIDE.md', guide);
    
    console.log('✅ Browser automation guide created: BUILD-IN-BROWSER-GUIDE.md');
    console.log('\n📊 Dashboard Specification:');
    console.log(`   - ${FEC_DASHBOARD_SPEC.filter((v, i, a) => a.findIndex(x => x.page === v.page) === i).length} Pages`);
    console.log(`   - ${FEC_DASHBOARD_SPEC.length} Visuals`);
    console.log(`   - Tables: bookingitems, account_management, bookingitemsguests, bookingitems_categories`);
    
    return guide;
}

function getVisualIcon(type: string): string {
    const icons: Record<string, string> = {
        'card': 'Card',
        'lineChart': 'Line chart',
        'barChart': 'Clustered bar chart',
        'columnChart': 'Clustered column chart',
        'donutChart': 'Donut chart',
        'funnelChart': 'Funnel chart',
        'table': 'Table',
        'treemap': 'Treemap',
        'matrix': 'Matrix'
    };
    return icons[type] || type;
}

function getNextStep(fields: any): number {
    let step = 3;
    if (fields.axis) step++;
    if (fields.values) step++;
    if (fields.legend) step++;
    return step;
}

// Run the generator
generateBrowserAutomationGuide()
    .then(() => {
        console.log('\n✅ Guide generation complete!');
        console.log('\n🚀 NEXT: Use BUILD-IN-BROWSER-GUIDE.md to build your dashboard!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('\n❌ Error:', error.message);
        process.exit(1);
    });

