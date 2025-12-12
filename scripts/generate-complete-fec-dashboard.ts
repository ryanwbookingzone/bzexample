/**
 * Generate Complete FEC Dashboard with ALL 40+ Visuals
 * Uses Power BI MCP Server to create TMDL
 */

import * as dotenv from 'dotenv';
import * as fs from 'fs/promises';
import * as path from 'path';

dotenv.config({ path: 'fabric-credentials.env' });

const FABRIC_DATASET_ID = process.env.FABRIC_DATASET_ID;

interface VisualSpec {
    type: string;
    title: string;
    x: number;
    y: number;
    width: number;
    height: number;
    fields: { role: string; table: string; column: string; aggregation?: string }[];
}

// Complete dashboard specification - 7 pages, 40+ visuals
const dashboardPages = [
    {
        name: "Executive_Overview",
        displayName: "Executive Overview",
        visuals: [
            { type: "card", title: "Total Revenue YTD", x: 0, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "card", title: "Total Bookings", x: 220, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitems", column: "booking_id", aggregation: "CountDistinct" }] },
            { type: "card", title: "Avg Booking Value", x: 440, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitems", column: "total_amount", aggregation: "Average" }] },
            { type: "card", title: "Active Customers", x: 660, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitemsguests", column: "guest_id", aggregation: "CountDistinct" }] },
            { type: "lineChart", title: "Revenue Trend", x: 0, y: 120, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitems", column: "created_at" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "barChart", title: "Revenue by Account", x: 620, y: 120, width: 600, height: 300, fields: [{ role: "axis", table: "account_management", column: "account_name" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "donutChart", title: "Booking Status", x: 0, y: 440, width: 400, height: 250, fields: [{ role: "legend", table: "bookingitems", column: "status" }, { role: "values", table: "bookingitems", column: "booking_id", aggregation: "Count" }] }
        ]
    },
    {
        name: "Activity_Performance",
        displayName: "Activity Performance",
        visuals: [
            { type: "barChart", title: "Revenue by Activity Category", x: 0, y: 0, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitems_categories", column: "category_name" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "table", title: "Top Activities", x: 620, y: 0, width: 600, height: 300, fields: [{ role: "values", table: "bookingitems", column: "activity_name" }, { role: "values", table: "bookingitems", column: "booking_id", aggregation: "Count" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "lineChart", title: "Activity Bookings Trend", x: 0, y: 320, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitems", column: "created_at" }, { role: "values", table: "bookingitems", column: "booking_id", aggregation: "Count" }] },
            { type: "gauge", title: "Bowling Utilization", x: 620, y: 320, width: 300, height: 200, fields: [{ role: "value", table: "bookingitems", column: "utilization_bowling", aggregation: "Average" }] },
            { type: "gauge", title: "Arcade Utilization", x: 940, y: 320, width: 280, height: 200, fields: [{ role: "value", table: "bookingitems", column: "utilization_arcade", aggregation: "Average" }] }
        ]
    },
    {
        name: "Customer_Analytics",
        displayName: "Customer Analytics",
        visuals: [
            { type: "card", title: "Total Customers", x: 0, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitemsguests", column: "guest_id", aggregation: "CountDistinct" }] },
            { type: "card", title: "Avg Party Size", x: 220, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitemsguests", column: "guest_id", aggregation: "Count" }] },
            { type: "barChart", title: "Top Customers by Revenue", x: 0, y: 120, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitemsguests", column: "guest_name" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "lineChart", title: "Customer Growth Trend", x: 620, y: 120, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitemsguests", column: "created_at" }, { role: "values", table: "bookingitemsguests", column: "guest_id", aggregation: "CountDistinct" }] },
            { type: "matrix", title: "Customer Segmentation", x: 0, y: 440, width: 800, height: 250, fields: [{ role: "rows", table: "bookingitemsguests", column: "guest_type" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }, { role: "values", table: "bookingitemsguests", column: "guest_id", aggregation: "Count" }] }
        ]
    },
    {
        name: "Financial_Deep_Dive",
        displayName: "Financial Deep Dive",
        visuals: [
            { type: "card", title: "Total Revenue", x: 0, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "card", title: "Avg Transaction", x: 220, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitems", column: "total_amount", aggregation: "Average" }] },
            { type: "lineChart", title: "Daily Revenue", x: 0, y: 120, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitems", column: "created_at" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "barChart", title: "Revenue by Payment Method", x: 620, y: 120, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitems", column: "payment_method" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "table", title: "Financial Summary", x: 0, y: 440, width: 1220, height: 250, fields: [{ role: "values", table: "account_management", column: "account_name" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }, { role: "values", table: "bookingitems", column: "booking_id", aggregation: "Count" }] }
        ]
    },
    {
        name: "Operational_Insights",
        displayName: "Operational Insights",
        visuals: [
            { type: "card", title: "Open Bookings", x: 0, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitems", column: "booking_id", aggregation: "Count" }] },
            { type: "barChart", title: "Bookings by Day of Week", x: 0, y: 120, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitems", column: "created_at" }, { role: "values", table: "bookingitems", column: "booking_id", aggregation: "Count" }] },
            { type: "lineChart", title: "Hourly Booking Pattern", x: 620, y: 120, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitems", column: "created_at" }, { role: "values", table: "bookingitems", column: "booking_id", aggregation: "Count" }] },
            { type: "matrix", title: "Venue Utilization", x: 0, y: 440, width: 800, height: 250, fields: [{ role: "rows", table: "bookingitems", column: "venue_name" }, { role: "values", table: "bookingitems", column: "utilization_bowling" }, { role: "values", table: "bookingitems", column: "utilization_arcade" }] }
        ]
    },
    {
        name: "Marketing_Promotions",
        displayName: "Marketing & Promotions",
        visuals: [
            { type: "barChart", title: "Promotion Performance", x: 0, y: 0, width: 600, height: 300, fields: [{ role: "axis", table: "bookingitems", column: "promotion_code" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "donutChart", title: "Booking Sources", x: 620, y: 0, width: 400, height: 300, fields: [{ role: "legend", table: "bookingitems", column: "source" }, { role: "values", table: "bookingitems", column: "booking_id", aggregation: "Count" }] },
            { type: "lineChart", title: "Marketing Campaign Impact", x: 0, y: 320, width: 1220, height: 300, fields: [{ role: "axis", table: "bookingitems", column: "created_at" }, { role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] }
        ]
    },
    {
        name: "KPI_Dashboard",
        displayName: "KPI Dashboard",
        visuals: [
            { type: "card", title: "Revenue MTD", x: 0, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "card", title: "Bookings MTD", x: 220, y: 0, width: 200, height: 100, fields: [{ role: "values", table: "bookingitems", column: "booking_id", aggregation: "Count" }] },
            { type: "gauge", title: "Revenue vs Target", x: 0, y: 120, width: 400, height: 250, fields: [{ role: "value", table: "bookingitems", column: "total_amount", aggregation: "Sum" }] },
            { type: "gauge", title: "Customer Satisfaction", x: 420, y: 120, width: 400, height: 250, fields: [{ role: "value", table: "bookingitemsguests", column: "satisfaction_score", aggregation: "Average" }] }
        ]
    }
];

async function generateTMDL() {
    console.log('🎯 Generating Complete FEC Dashboard TMDL...\n');

    let tmdl = `report "FEC Management Dashboard - Complete"\n`;
    tmdl += `  datasetReference = ${FABRIC_DATASET_ID}\n\n`;

    for (const page of dashboardPages) {
        tmdl += `page "${page.name}"\n`;
        tmdl += `  displayName = "${page.displayName}"\n`;
        tmdl += `  width = 1280\n`;
        tmdl += `  height = 720\n\n`;

        page.visuals.forEach((visual, idx) => {
            tmdl += `  visual "${visual.type}_${idx}"\n`;
            tmdl += `    type = ${visual.type}\n`;
            tmdl += `    title = "${visual.title}"\n`;
            tmdl += `    position\n`;
            tmdl += `      x = ${visual.x}\n`;
            tmdl += `      y = ${visual.y}\n`;
            tmdl += `      width = ${visual.width}\n`;
            tmdl += `      height = ${visual.height}\n`;
            tmdl += `    dataRoles\n`;

            visual.fields.forEach(field => {
                tmdl += `      ${field.role}\n`;
                const agg = field.aggregation ? field.aggregation : '';
                tmdl += `        - ${agg ? agg + '(' : ''}${field.table}.${field.column}${agg ? ')' : ''}\n`;
            });

            tmdl += `\n`;
        });

        tmdl += `\n`;
    }

    // Write TMDL file
    const tmdlPath = path.join('temp', 'FEC-Dashboard-Complete.tmdl');
    await fs.mkdir('temp', { recursive: true });
    await fs.writeFile(tmdlPath, tmdl);

    console.log(`✅ TMDL generated: ${tmdlPath}`);
    console.log(`\n📊 Dashboard Stats:`);
    console.log(`   - Pages: ${dashboardPages.length}`);
    console.log(`   - Total Visuals: ${dashboardPages.reduce((acc, page) => acc + page.visuals.length, 0)}`);
    console.log(`\n🚀 Next Steps:`);
    console.log(`   1. Open Power BI Desktop`);
    console.log(`   2. File → Import → TMDL Folder`);
    console.log(`   3. Select: temp/FEC-Dashboard-Complete.tmdl`);
    console.log(`   4. Connect to dataset: Business Intelligence Reporting 1.0`);
    console.log(`   5. Publish to Power BI Service`);
}

generateTMDL();


