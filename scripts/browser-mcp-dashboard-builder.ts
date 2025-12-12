/**
 * Browser MCP Dashboard Builder
 * 
 * Uses browser automation to build Power BI dashboards by:
 * 1. Navigating to Power BI Service
 * 2. Creating a new report
 * 3. Adding visuals through UI interaction
 * 4. Saving and exporting
 * 
 * This approach works with ALL visual types (including custom visuals)
 * and provides visual verification at every step.
 */

import * as dotenv from 'dotenv';
import * as fs from 'fs/promises';
import * as path from 'path';

// Load credentials
dotenv.config({ path: 'fabric-credentials.env' });

interface DashboardSpec {
    reportName: string;
    pages: PageSpec[];
}

interface PageSpec {
    name: string;
    displayName: string;
    visuals: VisualSpec[];
}

interface VisualSpec {
    type: 'card' | 'barChart' | 'lineChart' | 'table' | 'matrix' | 'donut' | 'gauge';
    title: string;
    fields: string[];
    position: { x: number; y: number; width: number; height: number };
}

// FEC Dashboard Specification
const FEC_DASHBOARD_SPEC: DashboardSpec = {
    reportName: 'FEC Management Dashboard',
    pages: [
        {
            name: 'ExecutiveOverview',
            displayName: 'Executive Overview',
            visuals: [
                {
                    type: 'card',
                    title: 'Total Revenue',
                    fields: ['Transactions[Total Revenue]'],
                    position: { x: 0, y: 0, width: 250, height: 150 }
                },
                {
                    type: 'card',
                    title: 'Total Transactions',
                    fields: ['Transactions[Transaction Count]'],
                    position: { x: 270, y: 0, width: 250, height: 150 }
                },
                {
                    type: 'card',
                    title: 'Avg Transaction Value',
                    fields: ['Transactions[Avg Transaction Value]'],
                    position: { x: 540, y: 0, width: 250, height: 150 }
                },
                {
                    type: 'barChart',
                    title: 'Revenue by Day of Week',
                    fields: ['Calendar[DayOfWeek]', 'Transactions[Total Revenue]'],
                    position: { x: 0, y: 170, width: 400, height: 300 }
                },
                {
                    type: 'lineChart',
                    title: 'Revenue Trend',
                    fields: ['Calendar[Date]', 'Transactions[Total Revenue]'],
                    position: { x: 420, y: 170, width: 600, height: 300 }
                }
            ]
        },
        {
            name: 'RevenueAnalysis',
            displayName: 'Revenue Analysis',
            visuals: [
                {
                    type: 'donut',
                    title: 'Revenue by Activity Type',
                    fields: ['Activities[Category]', 'Transactions[Total Revenue]'],
                    position: { x: 0, y: 0, width: 400, height: 350 }
                },
                {
                    type: 'lineChart',
                    title: 'Revenue by Hour',
                    fields: ['Calendar[Hour]', 'Transactions[Total Revenue]'],
                    position: { x: 420, y: 0, width: 600, height: 350 }
                },
                {
                    type: 'table',
                    title: 'Revenue by Activity Detail',
                    fields: [
                        'Activities[ActivityName]',
                        'Transactions[Total Revenue]',
                        'Transactions[Transaction Count]',
                        'Transactions[Avg Transaction Value]'
                    ],
                    position: { x: 0, y: 370, width: 1020, height: 350 }
                }
            ]
        },
        {
            name: 'CustomerAnalytics',
            displayName: 'Customer Analytics',
            visuals: [
                {
                    type: 'card',
                    title: 'Total Customers',
                    fields: ['Customers[Customer Count]'],
                    position: { x: 0, y: 0, width: 250, height: 150 }
                },
                {
                    type: 'card',
                    title: 'New Customers',
                    fields: ['Customers[New Customers This Month]'],
                    position: { x: 270, y: 0, width: 250, height: 150 }
                },
                {
                    type: 'card',
                    title: 'Customer LTV',
                    fields: ['Customers[Lifetime Value]'],
                    position: { x: 540, y: 0, width: 250, height: 150 }
                },
                {
                    type: 'lineChart',
                    title: 'Customer Acquisition Trend',
                    fields: ['Calendar[Month]', 'Customers[New Customers]'],
                    position: { x: 0, y: 170, width: 500, height: 300 }
                },
                {
                    type: 'barChart',
                    title: 'Birthday Month Distribution',
                    fields: ['Customers[BirthdayMonth]', 'Customers[Customer Count]'],
                    position: { x: 520, y: 170, width: 500, height: 300 }
                }
            ]
        },
        {
            name: 'Operations',
            displayName: 'Operations Dashboard',
            visuals: [
                {
                    type: 'gauge',
                    title: 'Labor Cost % of Revenue',
                    fields: ['Labor[Labor Cost Percentage]'],
                    position: { x: 0, y: 0, width: 300, height: 250 }
                },
                {
                    type: 'card',
                    title: 'Total Labor Hours',
                    fields: ['Labor[Total Hours]'],
                    position: { x: 320, y: 0, width: 230, height: 120 }
                },
                {
                    type: 'card',
                    title: 'Revenue per Labor Hour',
                    fields: ['Labor[Revenue per Hour]'],
                    position: { x: 320, y: 130, width: 230, height: 120 }
                },
                {
                    type: 'lineChart',
                    title: 'Labor Cost Trend',
                    fields: ['Calendar[Date]', 'Labor[Total Labor Cost]'],
                    position: { x: 0, y: 270, width: 550, height: 300 }
                },
                {
                    type: 'barChart',
                    title: 'Transactions by Day Part',
                    fields: ['Calendar[DayPart]', 'Transactions[Transaction Count]'],
                    position: { x: 570, y: 0, width: 450, height: 570 }
                }
            ]
        }
    ]
};

/**
 * Main automation function - would use Browser MCP tools
 * 
 * This is a GUIDE for how you would structure the automation.
 * The actual MCP tool calls would be made by Claude during execution.
 */
async function buildDashboardWithBrowserMCP() {
    console.log(`
╔═══════════════════════════════════════════════════════════════════╗
║                                                                   ║
║   🌐 BROWSER MCP DASHBOARD BUILDER                               ║
║   Family Entertainment Center Management Dashboard              ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝

This script provides the AUTOMATION GUIDE for building dashboards
using Browser MCP tools. Claude will execute these steps:

PHASE 1: Navigate & Authenticate
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Navigate to: https://app.powerbi.com
2. Take snapshot to see login state
3. Handle authentication if needed
4. Navigate to workspace: ${process.env.FABRIC_WORKSPACE_NAME}

PHASE 2: Create New Report
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Click "New" → "Report"
2. Select dataset: ${process.env.FABRIC_DATASET_NAME}
3. Wait for editor to load (look for "Visualizations" pane)

PHASE 3: Build ${FEC_DASHBOARD_SPEC.pages.length} Pages
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`);

    for (let pageIndex = 0; pageIndex < FEC_DASHBOARD_SPEC.pages.length; pageIndex++) {
        const page = FEC_DASHBOARD_SPEC.pages[pageIndex];
        
        console.log(`
📄 PAGE ${pageIndex + 1}: ${page.displayName}
   Visuals: ${page.visuals.length}
`);
        
        for (let visualIndex = 0; visualIndex < page.visuals.length; visualIndex++) {
            const visual = page.visuals[visualIndex];
            
            console.log(`   ${visualIndex + 1}. ${visual.type.toUpperCase()}: ${visual.title}`);
            console.log(`      Fields: ${visual.fields.join(', ')}`);
            console.log(`      Position: (${visual.position.x}, ${visual.position.y})`);
            console.log(`      Size: ${visual.position.width}x${visual.position.height}`);
            console.log(`      
      Browser MCP Steps:
      → Take snapshot to see current state
      → Click visual type: "${visual.type}"
      → Click/drag fields: ${visual.fields[0]}
      → Position visual at (${visual.position.x}, ${visual.position.y})
      → Take screenshot: "page${pageIndex + 1}_visual${visualIndex + 1}.png"
`);
        }
        
        if (pageIndex < FEC_DASHBOARD_SPEC.pages.length - 1) {
            console.log(`   ➕ Add new page (click "Add page" button)`);
        }
    }
    
    console.log(`
PHASE 4: Save & Export
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Click "Save" button
2. Enter name: "${FEC_DASHBOARD_SPEC.reportName}"
3. Take final screenshot (full page)
4. Optional: Export to PBIX (File → Download)

PHASE 5: Verification
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Navigate through all pages
2. Take screenshot of each page
3. Check console for errors
4. Verify all visuals render correctly

╔═══════════════════════════════════════════════════════════════════╗
║                                                                   ║
║   ✅ AUTOMATION GUIDE COMPLETE                                   ║
║                                                                   ║
║   Next: Ask Claude to execute this using Browser MCP tools      ║
║   Command: "Execute the browser MCP automation plan above"      ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝
`);
    
    // Save spec for reference
    await fs.mkdir('./temp', { recursive: true });
    await fs.writeFile(
        './temp/fec-browser-mcp-spec.json',
        JSON.stringify(FEC_DASHBOARD_SPEC, null, 2)
    );
    
    console.log(`📄 Dashboard spec saved: ./temp/fec-browser-mcp-spec.json\n`);
}

// Generate detailed steps document
async function generateBrowserMCPSteps() {
    const steps = `# Browser MCP Automation Steps for FEC Dashboard

## Prerequisites
- Power BI Service access (https://app.powerbi.com)
- Workspace: ${process.env.FABRIC_WORKSPACE_NAME}
- Dataset: ${process.env.FABRIC_DATASET_NAME}
- Browser MCP tools available in Cursor

---

## Step-by-Step Automation

${FEC_DASHBOARD_SPEC.pages.map((page, pageIdx) => `
### Page ${pageIdx + 1}: ${page.displayName}

${page.visuals.map((visual, visualIdx) => `
#### Visual ${visualIdx + 1}: ${visual.title} (${visual.type})

\`\`\`typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "${visual.type} visual button",
    ref: "[data-visual-type='${visual.type}']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: ${visual.fields[0]}
await browser_click({
    element: "${visual.fields[0]} field",
    ref: "[title='${visual.fields[0]}']"
});

${visual.fields.slice(1).map(field => `
// 5. Add additional field: ${field}
await browser_click({
    element: "${field} field",
    ref: "[title='${field}']"
});
`).join('')}

// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_${pageIdx + 1}_visual_${visualIdx + 1}_${visual.type}.png"
});
\`\`\`

**Expected Result:** ${visual.title} showing ${visual.fields.join(', ')}

`).join('\n')}

${pageIdx < FEC_DASHBOARD_SPEC.pages.length - 1 ? `
---

**Add New Page:**
\`\`\`typescript
await browser_click({
    element: "Add page button",
    ref: "[aria-label='Add page']"
});
\`\`\`
` : ''}
`).join('\n')}

---

## Save & Export

\`\`\`typescript
// 1. Save report
await browser_click({
    element: "Save button",
    ref: "[data-testid='save-button']"
});

// 2. Enter name
await browser_type({
    element: "Report name",
    ref: "[data-testid='report-name-input']",
    text: "${FEC_DASHBOARD_SPEC.reportName}",
    submit: true
});

// 3. Take final screenshot
await browser_take_screenshot({
    filename: "dashboard_final.png",
    fullPage: true
});
\`\`\`

---

## Summary

- **Total Pages:** ${FEC_DASHBOARD_SPEC.pages.length}
- **Total Visuals:** ${FEC_DASHBOARD_SPEC.pages.reduce((sum, p) => sum + p.visuals.length, 0)}
- **Estimated Time:** ${FEC_DASHBOARD_SPEC.pages.reduce((sum, p) => sum + p.visuals.length, 0) * 30} seconds (30s per visual)

**Screenshots Generated:** ${FEC_DASHBOARD_SPEC.pages.reduce((sum, p) => sum + p.visuals.length, 0) + FEC_DASHBOARD_SPEC.pages.length}
`;
    
    await fs.writeFile('./BROWSER-MCP-STEPS.md', steps);
    console.log('📄 Detailed steps saved: ./BROWSER-MCP-STEPS.md\n');
}

async function main() {
    await buildDashboardWithBrowserMCP();
    await generateBrowserMCPSteps();
}

if (require.main === module) {
    main().catch(console.error);
}

export { FEC_DASHBOARD_SPEC, buildDashboardWithBrowserMCP };

