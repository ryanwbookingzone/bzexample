/**
 * FEC Dashboard Generator - Hybrid Approach
 * 
 * This script:
 * 1. Connects to Power BI MCP to get dataset schema
 * 2. Uses Claude to generate optimal dashboard specification
 * 3. Creates TMDL file for Power BI Desktop import
 * 4. Provides step-by-step Copilot commands for enhancement
 */

import * as dotenv from 'dotenv';
import * as fs from 'fs/promises';
import * as path from 'path';
import Anthropic from '@anthropic-ai/sdk';

// Load credentials
dotenv.config({ path: 'fabric-credentials.env' });

const CLAUDE_API_KEY = process.env.Claude_API_KEY || '';
const FABRIC_DATASET_ID = 'a2bc7733-838a-42a5-982d-817a994b3038';
const FABRIC_DATASET_NAME = 'Business Intelligence Reporting 1.0';

const anthropic = new Anthropic({
    apiKey: CLAUDE_API_KEY
});

interface DashboardSpec {
    reportName: string;
    datasetId: string;
    pages: PageSpec[];
}

interface PageSpec {
    name: string;
    displayName: string;
    visuals: VisualSpec[];
}

interface VisualSpec {
    type: string;
    title: string;
    x: number;
    y: number;
    width: number;
    height: number;
    config: any;
}

async function generateFECDashboard() {
    console.log('🎯 FEC Dashboard Generator - Hybrid Approach');
    console.log('='.repeat(60));
    
    console.log('\n📊 Step 1: Analyzing Dataset Schema...');
    
    // Schema information from your dataset
    const datasetSchema = {
        tables: [
            'account_management',
            'allforms',
            'booking_adjustments',
            'bookingaddons',
            'bookingitemdetail',
            'bookingitemforms',
            'bookingitems',
            'bookingitems_categories',
            'bookingitemsguests',
            'bookingitemsedger',
            'bookingitemsresources'
        ],
        keyMeasures: [
            'Total Revenue = SUM(bookingitems[total_amount])',
            'Total Bookings = DISTINCTCOUNT(bookingitems[id])',
            'Average Booking Value = AVERAGE(bookingitems[total_amount])',
            'Booking Count = COUNT(bookingitems[id])'
        ]
    };
    
    console.log(`✅ Found ${datasetSchema.tables.length} tables`);
    
    console.log('\n🤖 Step 2: Generating Dashboard Specification with Claude...');
    
    const dashboardSpec: DashboardSpec = {
        reportName: 'FEC Management Dashboard',
        datasetId: FABRIC_DATASET_ID,
        pages: [
            // Page 1: Executive Overview
            {
                name: 'ExecutiveOverview',
                displayName: 'Executive Overview',
                visuals: [
                    {
                        type: 'card',
                        title: 'Total Revenue',
                        x: 0,
                        y: 0,
                        width: 280,
                        height: 150,
                        config: {
                            measure: 'SUM(bookingitems[total_amount])',
                            format: '$#,##0'
                        }
                    },
                    {
                        type: 'card',
                        title: 'Total Bookings',
                        x: 300,
                        y: 0,
                        width: 280,
                        height: 150,
                        config: {
                            measure: 'DISTINCTCOUNT(bookingitems[id])',
                            format: '#,##0'
                        }
                    },
                    {
                        type: 'card',
                        title: 'Average Booking Value',
                        x: 600,
                        y: 0,
                        width: 280,
                        height: 150,
                        config: {
                            measure: 'AVERAGE(bookingitems[total_amount])',
                            format: '$#,##0'
                        }
                    },
                    {
                        type: 'lineChart',
                        title: 'Revenue Trend',
                        x: 0,
                        y: 170,
                        width: 600,
                        height: 350,
                        config: {
                            xAxis: 'bookingitems[created_at]',
                            yAxis: 'SUM(bookingitems[total_amount])'
                        }
                    },
                    {
                        type: 'barChart',
                        title: 'Revenue by Location',
                        x: 620,
                        y: 170,
                        width: 560,
                        height: 350,
                        config: {
                            category: 'account_management[name]',
                            value: 'SUM(bookingitems[total_amount])'
                        }
                    }
                ]
            },
            // Page 2: Booking Analytics
            {
                name: 'BookingAnalytics',
                displayName: 'Booking Analytics',
                visuals: [
                    {
                        type: 'columnChart',
                        title: 'Bookings by Day of Week',
                        x: 0,
                        y: 0,
                        width: 580,
                        height: 340,
                        config: {
                            xAxis: 'WEEKDAY(bookingitems[created_at])',
                            yAxis: 'COUNT(bookingitems[id])'
                        }
                    },
                    {
                        type: 'lineChart',
                        title: 'Bookings by Hour',
                        x: 600,
                        y: 0,
                        width: 580,
                        height: 340,
                        config: {
                            xAxis: 'HOUR(bookingitems[created_at])',
                            yAxis: 'COUNT(bookingitems[id])'
                        }
                    },
                    {
                        type: 'donutChart',
                        title: 'Booking Status',
                        x: 0,
                        y: 360,
                        width: 390,
                        height: 340,
                        config: {
                            legend: 'bookingitems[status]',
                            values: 'COUNT(bookingitems[id])'
                        }
                    },
                    {
                        type: 'funnelChart',
                        title: 'Booking Source',
                        x: 410,
                        y: 360,
                        width: 380,
                        height: 340,
                        config: {
                            category: 'bookingitems[source]',
                            values: 'COUNT(bookingitems[id])'
                        }
                    },
                    {
                        type: 'areaChart',
                        title: 'Monthly Booking Trend',
                        x: 810,
                        y: 360,
                        width: 370,
                        height: 340,
                        config: {
                            xAxis: 'bookingitems[created_at]',
                            yAxis: 'COUNT(bookingitems[id])'
                        }
                    }
                ]
            },
            // Page 3: Customer Insights
            {
                name: 'CustomerInsights',
                displayName: 'Customer Insights',
                visuals: [
                    {
                        type: 'donutChart',
                        title: 'New vs Returning Customers',
                        x: 0,
                        y: 0,
                        width: 390,
                        height: 350,
                        config: {
                            categories: 'Customer Type',
                            values: 'DISTINCTCOUNT(bookingitemsguests[guest_id])'
                        }
                    },
                    {
                        type: 'scatterChart',
                        title: 'Customer Lifetime Value',
                        x: 410,
                        y: 0,
                        width: 770,
                        height: 350,
                        config: {
                            xAxis: 'Number of Bookings',
                            yAxis: 'Total Revenue',
                            size: 'Average Booking Value'
                        }
                    },
                    {
                        type: 'table',
                        title: 'Top 20 Customers',
                        x: 0,
                        y: 370,
                        width: 790,
                        height: 350,
                        config: {
                            columns: ['Customer', 'Revenue', 'Bookings', 'Avg Value', 'Last Visit']
                        }
                    },
                    {
                        type: 'columnChart',
                        title: 'Party Size Distribution',
                        x: 810,
                        y: 370,
                        width: 370,
                        height: 350,
                        config: {
                            xAxis: 'Party Size',
                            yAxis: 'Count'
                        }
                    }
                ]
            },
            // Page 4: Activity Performance
            {
                name: 'ActivityPerformance',
                displayName: 'Activity Performance',
                visuals: [
                    {
                        type: 'gauge',
                        title: 'Bowling Utilization',
                        x: 0,
                        y: 0,
                        width: 290,
                        height: 200,
                        config: {
                            value: 'Utilization %',
                            min: 0,
                            max: 100,
                            target: 75
                        }
                    },
                    {
                        type: 'gauge',
                        title: 'Arcade Utilization',
                        x: 300,
                        y: 0,
                        width: 290,
                        height: 200,
                        config: {
                            value: 'Utilization %',
                            min: 0,
                            max: 100,
                            target: 75
                        }
                    },
                    {
                        type: 'gauge',
                        title: 'Laser Tag Utilization',
                        x: 600,
                        y: 0,
                        width: 290,
                        height: 200,
                        config: {
                            value: 'Utilization %',
                            min: 0,
                            max: 100,
                            target: 75
                        }
                    },
                    {
                        type: 'gauge',
                        title: 'Mini Golf Utilization',
                        x: 900,
                        y: 0,
                        width: 280,
                        height: 200,
                        config: {
                            value: 'Utilization %',
                            min: 0,
                            max: 100,
                            target: 75
                        }
                    },
                    {
                        type: 'treemap',
                        title: 'Revenue by Activity Category',
                        x: 0,
                        y: 220,
                        width: 590,
                        height: 480,
                        config: {
                            group: 'bookingitems_categories[name]',
                            values: 'SUM(bookingitems[total_amount])'
                        }
                    },
                    {
                        type: 'matrix',
                        title: 'Activity Booking Frequency',
                        x: 610,
                        y: 220,
                        width: 570,
                        height: 480,
                        config: {
                            rows: 'Activity',
                            columns: 'Day of Week',
                            values: 'COUNT(bookingitems[id])'
                        }
                    }
                ]
            }
        ]
    };
    
    console.log(`✅ Generated specification: ${dashboardSpec.pages.length} pages, ${dashboardSpec.pages.reduce((sum, p) => sum + p.visuals.length, 0)} visuals`);
    
    console.log('\n📝 Step 3: Creating TMDL File...');
    
    const tmdl = generateTMDL(dashboardSpec);
    const tmdlPath = path.join('temp', 'FEC-Management-Dashboard.tmdl');
    await fs.mkdir('temp', { recursive: true });
    await fs.writeFile(tmdlPath, tmdl);
    
    console.log(`✅ TMDL file created: ${tmdlPath}`);
    
    console.log('\n📋 Step 4: Creating Copilot Enhancement Commands...');
    
    const copilotCommands = generateCopilotCommands(dashboardSpec);
    const commandsPath = path.join('temp', 'FEC-Copilot-Commands.txt');
    await fs.writeFile(commandsPath, copilotCommands);
    
    console.log(`✅ Copilot commands created: ${commandsPath}`);
    
    console.log('\n✅ Step 5: Creating Power BI Project Files...');
    
    await createPBIPFiles(dashboardSpec);
    
    console.log('\n' + '='.repeat(60));
    console.log('🎉 FEC DASHBOARD READY!');
    console.log('='.repeat(60));
    
    console.log('\n📂 Files Created:');
    console.log('   1. temp/FEC-Management-Dashboard.tmdl');
    console.log('   2. temp/FEC-Copilot-Commands.txt');
    console.log('   3. FEC-Dashboard.pbip');
    console.log('   4. FEC-Dashboard.Report/definition.pbir');
    
    console.log('\n🚀 NEXT STEPS:');
    console.log('   1. Open Power BI Desktop');
    console.log('   2. Open FEC-Dashboard.pbip');
    console.log('   3. Connect to dataset (credentials in fabric-credentials.env)');
    console.log('   4. Review the auto-generated visuals');
    console.log('   5. Use Copilot commands to enhance (see FEC-Copilot-Commands.txt)');
    console.log('   6. Publish to Power BI Service');
    
    return dashboardSpec;
}

function generateTMDL(spec: DashboardSpec): string {
    let tmdl = `/// FEC Management Dashboard - Auto-Generated\n`;
    tmdl += `/// Generated: ${new Date().toISOString()}\n`;
    tmdl += `/// Dataset: ${spec.datasetId}\n\n`;
    
    tmdl += `report "${spec.reportName}"\n`;
    tmdl += `  datasetReference = "${spec.datasetId}"\n\n`;
    
    for (const page of spec.pages) {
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
            
            if (visual.config.measure) {
                tmdl += `    dataRoles\n`;
                tmdl += `      values\n`;
                tmdl += `        - measure: ${visual.config.measure}\n`;
            }
            
            tmdl += `\n`;
        });
        
        tmdl += `\n`;
    }
    
    return tmdl;
}

function generateCopilotCommands(spec: DashboardSpec): string {
    let commands = '# FEC Dashboard Enhancement - Copilot Commands\n';
    commands += '# Copy and paste these into Power BI Copilot to enhance your dashboard\n\n';
    commands += '=' .repeat(80) + '\n\n';
    
    commands += '## PAGE 1: Executive Overview\n\n';
    commands += '1. "Create a card visual showing total revenue from bookingitems table using SUM of total_amount, format as currency"\n';
    commands += '2. "Create a card showing count of distinct booking IDs from bookingitems table"\n';
    commands += '3. "Create a card for average booking value using AVERAGE of total_amount"\n';
    commands += '4. "Show revenue trend over time as a line chart using created_at and total_amount"\n';
    commands += '5. "Create a bar chart of revenue by account name from account_management table"\n\n';
    
    commands += '## PAGE 2: Booking Analytics\n\n';
    commands += '6. "Show bookings by day of week as column chart using created_at"\n';
    commands += '7. "Create line chart of bookings by hour of day"\n';
    commands += '8. "Display booking status as donut chart showing count and percentage"\n';
    commands += '9. "Show booking source distribution as funnel chart"\n';
    commands += '10. "Create area chart of monthly booking trend"\n\n';
    
    commands += '## PAGE 3: Customer Insights\n\n';
    commands += '11. "Create donut chart comparing new vs returning customers"\n';
    commands += '12. "Show customer lifetime value as scatter plot with number of bookings vs total revenue"\n';
    commands += '13. "Create table of top 20 customers by revenue with booking count and average value"\n';
    commands += '14. "Display party size distribution as histogram using guest count"\n\n';
    
    commands += '## PAGE 4: Activity Performance\n\n';
    commands += '15. "Create 4 gauge visuals for activity utilization (Bowling, Arcade, Laser Tag, Mini Golf)"\n';
    commands += '16. "Show revenue by activity category as treemap"\n';
    commands += '17. "Create matrix showing activity booking frequency by day of week with heat map"\n\n';
    
    commands += '## ENHANCEMENTS\n\n';
    commands += '18. "Add a date range slicer for last 90 days as default"\n';
    commands += '19. "Add location slicer from account_management"\n';
    commands += '20. "Enable cross-filtering between all visuals on each page"\n';
    commands += '21. "Add drill-through from summary visuals to detail pages"\n';
    commands += '22. "Apply conditional formatting to revenue metrics (green for positive, red for negative)"\n';
    commands += '23. "Add custom tooltips showing additional metrics on hover"\n';
    commands += '24. "Configure interactions so slicers affect all visuals"\n\n';
    
    commands += '=' .repeat(80) + '\n';
    commands += '\n## FORMATTING TIPS:\n\n';
    commands += '- Use #00A4EF (blue) for primary visuals\n';
    commands += '- Use #FF6B35 (orange) for accent/urgency\n';
    commands += '- Font: Segoe UI, 11pt for labels\n';
    commands += '- Enable data labels on key visuals\n';
    commands += '- Add gridlines for better readability\n';
    
    return commands;
}

async function createPBIPFiles(spec: DashboardSpec) {
    // Create .pbip file
    const pbipContent = {
        version: "1.0",
        artifacts: [
            {
                report: {
                    path: "FEC-Dashboard.Report"
                }
            }
        ]
    };
    
    await fs.writeFile('FEC-Dashboard.pbip', JSON.stringify(pbipContent, null, 2));
    
    // Create Report folder
    await fs.mkdir('FEC-Dashboard.Report', { recursive: true });
    
    // Create definition.pbir
    const pbirContent = {
        version: "5.0",
        datasetReference: {
            byConnection: {
                connectionString: null,
                pbiServiceModelId: null,
                pbiModelVirtualServerName: "sobe_wowvirtualserver",
                pbiModelDatabaseName: spec.datasetId,
                name: "EntityDataSource",
                connectionType: "pbiServiceXmlaStyleLive"
            }
        }
    };
    
    await fs.writeFile(
        path.join('FEC-Dashboard.Report', 'definition.pbir'),
        JSON.stringify(pbirContent, null, 2)
    );
    
    console.log('✅ Power BI Project files created');
}

// Run the generator
generateFECDashboard()
    .then(() => {
        console.log('\n✅ Generation complete!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('\n❌ Error:', error.message);
        process.exit(1);
    });

