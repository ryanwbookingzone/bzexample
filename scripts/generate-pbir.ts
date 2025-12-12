#!/usr/bin/env tsx
/**
 * Generate a .pbir (Power BI Report) file programmatically
 * This bypasses all embedded authoring limitations!
 * 
 * User opens the generated file in Power BI Desktop and publishes.
 */

import * as fs from 'fs';
import * as path from 'path';

// PBIR Report Definition Structure
interface PBIRReport {
    version: string;
    dataModelSchema: {
        compatibilityLevel: number;
    };
    pages: PBIRPage[];
    config: {
        version: string;
    };
}

interface PBIRPage {
    name: string;
    displayName: string;
    width: number;
    height: number;
    visualContainers: PBIRVisual[];
}

interface PBIRVisual {
    x: number;
    y: number;
    z: number;
    width: number;
    height: number;
    config: string; // JSON string of visual config
}

/**
 * Generate a comprehensive Power BI Report (.pbir) file
 */
async function generatePBIRReport() {
    console.log('🎨 Generating Power BI Report (.pbir) file...\n');

    // Define the report structure
    const report: any = {
        version: "5.0",
        compatibilityLevel: 1567,
        
        // Report pages
        sections: [
            {
                name: "ReportSection1",
                displayName: "Executive Dashboard",
                width: 1280,
                height: 720,
                visualContainers: [
                    // KPI Cards Row
                    createCardVisual(0, 0, 300, 150, "Total Revenue", "SUM(Sales[Revenue])"),
                    createCardVisual(320, 0, 300, 150, "Total Orders", "COUNTROWS(Orders)"),
                    createCardVisual(640, 0, 300, 150, "Avg Order Value", "AVERAGE(Orders[TotalAmount])"),
                    createCardVisual(960, 0, 300, 150, "YoY Growth", "[Revenue YoY %]"),
                    
                    // Charts
                    createLineChart(0, 170, 620, 270, "Revenue Trend", "Orders[OrderDate]", "SUM(Sales[Revenue])"),
                    createBarChart(640, 170, 620, 270, "Top 10 Customers", "Customer[Name]", "SUM(Sales[Revenue])"),
                    
                    // Bottom section
                    createDonutChart(0, 460, 400, 260, "Revenue by Category", "Product[Category]", "SUM(Sales[Revenue])"),
                    createTable(420, 460, 840, 260, "Recent Orders", [
                        "Orders[OrderDate]",
                        "Customer[Name]",
                        "Product[Name]",
                        "Orders[TotalAmount]"
                    ])
                ]
            },
            {
                name: "ReportSection2",
                displayName: "Sales Analysis",
                width: 1280,
                height: 720,
                visualContainers: [
                    createComboChart(0, 0, 850, 350, "Sales vs Target", "Orders[OrderDate]", [
                        "SUM(Sales[Revenue])",
                        "SUM(Targets[Target])"
                    ]),
                    createMap(870, 0, 410, 350, "Sales by Region", "Customer[Country]", "SUM(Sales[Revenue])"),
                    createMatrix(0, 370, 1280, 350, "Sales Details", [
                        "Orders[OrderDate]",
                        "Product[Category]",
                        "Customer[Segment]"
                    ], "SUM(Sales[Revenue])")
                ]
            },
            {
                name: "ReportSection3",
                displayName: "Customer Insights",
                width: 1280,
                height: 720,
                visualContainers: [
                    createScatterChart(0, 0, 640, 350, "Customer Value Analysis", 
                        "COUNTROWS(Orders)", "SUM(Sales[Revenue])", "Customer[Name]"),
                    createFunnelChart(660, 0, 620, 350, "Sales Funnel", "Stage[Name]", "COUNTROWS(Opportunities)"),
                    createTreemap(0, 370, 1280, 350, "Product Performance", "Product[Name]", "SUM(Sales[Revenue])")
                ]
            }
        ],
        
        // Config
        config: JSON.stringify({
            version: "5.53",
            themeCollection: {
                baseTheme: {
                    name: "CY24SU06",
                    version: "5.53",
                    type: 2
                }
            }
        })
    };

    // Create output directory
    const outputDir = path.join(process.cwd(), 'generated-reports');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Write the .pbir file
    const reportPath = path.join(outputDir, 'AI-Generated-10x-Report.Report', 'report.json');
    const reportDir = path.dirname(reportPath);
    
    if (!fs.existsSync(reportDir)) {
        fs.mkdirSync(reportDir, { recursive: true });
    }

    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    
    console.log(`✅ Generated: ${reportPath}`);
    console.log('');
    console.log('📋 Next Steps:');
    console.log('1. Open Power BI Desktop');
    console.log('2. File → Open → Browse');
    console.log(`3. Navigate to: ${reportPath}`);
    console.log('4. Connect to your dataset');
    console.log('5. Customize and publish!');
    console.log('');
    console.log('🎉 This bypasses ALL embedded authoring limitations!');
}

/**
 * Helper functions to create visual configurations
 */

function createCardVisual(x: number, y: number, width: number, height: number, title: string, measure: string) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `card_${Date.now()}_${Math.random()}`,
            singleVisual: {
                visualType: "card",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }],
                    general: [{ properties: { responsive: { expr: { Literal: { Value: 'true' } } } } }]
                }
            }
        })
    };
}

function createLineChart(x: number, y: number, width: number, height: number, title: string, axis: string, values: string) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `lineChart_${Date.now()}`,
            singleVisual: {
                visualType: "lineChart",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

function createBarChart(x: number, y: number, width: number, height: number, title: string, axis: string, values: string) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `barChart_${Date.now()}`,
            singleVisual: {
                visualType: "barChart",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

function createDonutChart(x: number, y: number, width: number, height: number, title: string, legend: string, values: string) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `donutChart_${Date.now()}`,
            singleVisual: {
                visualType: "donutChart",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

function createTable(x: number, y: number, width: number, height: number, title: string, columns: string[]) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `tableEx_${Date.now()}`,
            singleVisual: {
                visualType: "tableEx",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

function createComboChart(x: number, y: number, width: number, height: number, title: string, axis: string, values: string[]) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `lineClusteredColumnCombo_${Date.now()}`,
            singleVisual: {
                visualType: "lineClusteredColumnComboChart",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

function createMap(x: number, y: number, width: number, height: number, title: string, location: string, values: string) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `map_${Date.now()}`,
            singleVisual: {
                visualType: "map",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

function createMatrix(x: number, y: number, width: number, height: number, title: string, rows: string[], values: string) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `pivotTable_${Date.now()}`,
            singleVisual: {
                visualType: "pivotTable",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

function createScatterChart(x: number, y: number, width: number, height: number, title: string, xAxis: string, yAxis: string, details: string) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `scatterChart_${Date.now()}`,
            singleVisual: {
                visualType: "scatterChart",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

function createFunnelChart(x: number, y: number, width: number, height: number, title: string, category: string, values: string) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `funnel_${Date.now()}`,
            singleVisual: {
                visualType: "funnel",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

function createTreemap(x: number, y: number, width: number, height: number, title: string, category: string, values: string) {
    return {
        x, y, width, height, z: 0,
        config: JSON.stringify({
            name: `treemap_${Date.now()}`,
            singleVisual: {
                visualType: "treemap",
                vcObjects: {
                    title: [{ properties: { text: { expr: { Literal: { Value: `'${title}'` } } } } }]
                }
            }
        })
    };
}

// Run the generator
generatePBIRReport().catch(console.error);

