#!/usr/bin/env tsx
/**
 * Generate a .pbit (Power BI Template) file
 * This is a ZIP file containing Layout, DataModelSchema, and other components
 * that Power BI Desktop can directly open!
 */

import * as fs from 'fs';
import * as path from 'path';
import AdmZip from 'adm-zip';

/**
 * Generate a complete .pbit template file
 */
async function generatePBITTemplate() {
    console.log('🎨 Generating Power BI Template (.pbit) file...\n');

    const outputDir = path.join(process.cwd(), 'generated-reports');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Create a temporary directory for the template components
    const tempDir = path.join(outputDir, '_temp_pbit');
    if (fs.existsSync(tempDir)) {
        fs.rmSync(tempDir, { recursive: true });
    }
    fs.mkdirSync(tempDir, { recursive: true });

    // 1. Create DataModelSchema (describes the data model)
    const dataModelSchema = {
        "name": "SemanticModel",
        "compatibilityLevel": 1567,
        "model": {
            "culture": "en-US",
            "dataAccessOptions": {
                "legacyRedirects": true,
                "returnErrorValuesAsNull": true
            },
            "tables": []
        }
    };

    fs.writeFileSync(
        path.join(tempDir, 'DataModelSchema'),
        JSON.stringify(dataModelSchema)
    );

    // 2. Create Report directory first
    const reportDir = path.join(tempDir, 'Report');
    if (!fs.existsSync(reportDir)) {
        fs.mkdirSync(reportDir, { recursive: true });
    }

    // 3. Create Layout (the report visual layout)
    const layout = {
        "id": 0,
        "resourcePackages": [
            {
                "resourcePackage": {
                    "type": "LocalReport",
                    "items": {
                        "Report": {
                            "type": "json",
                            "content": JSON.stringify(createReportDefinition())
                        }
                    }
                }
            }
        ],
        "config": JSON.stringify({
            "version": "5.53",
            "themeCollection": {
                "baseTheme": {
                    "name": "CY24SU06",
                    "version": "5.53",
                    "type": 2
                }
            }
        }),
        "layoutOptimization": 0
    };

    fs.writeFileSync(
        path.join(reportDir, 'Layout'),
        JSON.stringify(layout)
    );

    // 4. Create Version file
    fs.writeFileSync(
        path.join(tempDir, 'Version'),
        '2.0'
    );

    // 5. Create [Content_Types].xml
    const contentTypes = `<?xml version="1.0" encoding="utf-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="json" ContentType="application/json" />
  <Default Extension="xml" ContentType="application/xml" />
</Types>`;

    fs.writeFileSync(
        path.join(tempDir, '[Content_Types].xml'),
        contentTypes
    );

    // 6. Create SecurityBindings (empty for template)
    fs.writeFileSync(
        path.join(tempDir, 'SecurityBindings'),
        ''
    );

    // 7. Create Settings
    const settings = {
        "defaultDataset": null
    };
    fs.writeFileSync(
        path.join(tempDir, 'Settings'),
        JSON.stringify(settings)
    );

    // 8. Create DiagramState (visual diagram info)
    fs.writeFileSync(
        path.join(tempDir, 'DiagramState'),
        '[]'
    );

    // Now ZIP everything into a .pbit file
    console.log('📦 Zipping components into .pbit file...');
    
    const zip = new AdmZip();
    
    // Add all files from temp directory
    addDirectoryToZip(zip, tempDir, '');

    const pbitPath = path.join(outputDir, 'AI-Generated-10x-Report.pbit');
    zip.writeZip(pbitPath);

    // Clean up temp directory
    fs.rmSync(tempDir, { recursive: true });

    console.log(`✅ Generated: ${pbitPath}\n`);
    console.log('📋 Next Steps:');
    console.log('1. Double-click the .pbit file to open in Power BI Desktop');
    console.log('   (Or: File → Open in Power BI Desktop)');
    console.log('2. Connect to your data source when prompted');
    console.log('3. Customize the visuals and layout');
    console.log('4. Save as .pbix or publish to Power BI Service!');
    console.log('');
    console.log('🎉 This is a REAL Power BI Template file!');
}

/**
 * Add directory contents to ZIP recursively
 */
function addDirectoryToZip(zip: AdmZip, dirPath: string, zipPath: string) {
    const items = fs.readdirSync(dirPath);
    
    for (const item of items) {
        const itemPath = path.join(dirPath, item);
        const itemZipPath = zipPath ? path.join(zipPath, item) : item;
        
        const stat = fs.statSync(itemPath);
        if (stat.isDirectory()) {
            addDirectoryToZip(zip, itemPath, itemZipPath);
        } else {
            zip.addLocalFile(itemPath, path.dirname(itemZipPath));
        }
    }
}

/**
 * Create the report definition with 3 pages of visuals
 */
function createReportDefinition() {
    return {
        "name": "AI Generated 10x Report",
        "version": "5.0",
        "sections": [
            {
                "name": "ReportSection",
                "displayName": "Executive Dashboard",
                "filters": "[]",
                "ordinal": 0,
                "visualContainers": [
                    // Row 1: KPI Cards
                    createCardVisual(0, 0, 250, 140, "Total Revenue", "#1f77b4"),
                    createCardVisual(270, 0, 250, 140, "Total Orders", "#ff7f0e"),
                    createCardVisual(540, 0, 250, 140, "Avg Order Value", "#2ca02c"),
                    createCardVisual(810, 0, 250, 140, "YoY Growth %", "#d62728"),
                    
                    // Row 2: Charts
                    createLineChartVisual(0, 160, 520, 280, "Revenue Trend Over Time"),
                    createBarChartVisual(540, 160, 520, 280, "Top 10 Customers by Revenue"),
                    
                    // Row 3: More Insights
                    createDonutChartVisual(0, 460, 350, 260, "Revenue by Product Category"),
                    createTableVisual(370, 460, 690, 260, "Recent Transactions")
                ]
            },
            {
                "name": "ReportSection2",
                "displayName": "Sales Analysis",
                "filters": "[]",
                "ordinal": 1,
                "visualContainers": [
                    createComboChartVisual(0, 0, 700, 350, "Sales vs Forecast"),
                    createMapVisual(720, 0, 340, 350, "Sales by Geography"),
                    createMatrixVisual(0, 370, 1060, 350, "Sales Breakdown Matrix")
                ]
            },
            {
                "name": "ReportSection3",
                "displayName": "Customer Insights",
                "filters": "[]",
                "ordinal": 2,
                "visualContainers": [
                    createScatterChartVisual(0, 0, 530, 360, "Customer Lifetime Value Analysis"),
                    createFunnelChartVisual(550, 0, 510, 360, "Sales Funnel Conversion"),
                    createTreemapVisual(0, 380, 1060, 340, "Product Portfolio Performance")
                ]
            }
        ]
    };
}

/**
 * Visual creator helper functions
 */

function createCardVisual(x: number, y: number, width: number, height: number, title: string, color: string) {
    const id = Math.floor(Math.random() * 1000000);
    return {
        "x": x,
        "y": y,
        "z": 1000 + id,
        "width": width,
        "height": height,
        "config": JSON.stringify({
            "name": `card_${id}`,
            "layouts": [
                {
                    "id": 0,
                    "position": {
                        "x": x,
                        "y": y,
                        "z": 1000 + id,
                        "width": width,
                        "height": height
                    }
                }
            ],
            "singleVisual": {
                "visualType": "card",
                "objects": {
                    "categoryLabels": [
                        {
                            "properties": {
                                "show": {
                                    "expr": {
                                        "Literal": {
                                            "Value": "true"
                                        }
                                    }
                                },
                                "fontSize": {
                                    "expr": {
                                        "Literal": {
                                            "Value": "12D"
                                        }
                                    }
                                }
                            }
                        }
                    ],
                    "labels": [
                        {
                            "properties": {
                                "fontSize": {
                                    "expr": {
                                        "Literal": {
                                            "Value": "32D"
                                        }
                                    }
                                },
                                "color": {
                                    "solid": {
                                        "color": {
                                            "expr": {
                                                "Literal": {
                                                    "Value": `'${color}'`
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    ],
                    "title": [
                        {
                            "properties": {
                                "text": {
                                    "expr": {
                                        "Literal": {
                                            "Value": `'${title}'`
                                        }
                                    }
                                },
                                "fontSize": {
                                    "expr": {
                                        "Literal": {
                                            "Value": "14D"
                                        }
                                    }
                                },
                                "fontColor": {
                                    "solid": {
                                        "color": {
                                            "expr": {
                                                "Literal": {
                                                    "Value": "'#666666'"
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    ]
                }
            }
        })
    };
}

function createLineChartVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "lineChart", title, id);
}

function createBarChartVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "barChart", title, id);
}

function createDonutChartVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "donutChart", title, id);
}

function createTableVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "tableEx", title, id);
}

function createComboChartVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "lineClusteredColumnComboChart", title, id);
}

function createMapVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "map", title, id);
}

function createMatrixVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "pivotTable", title, id);
}

function createScatterChartVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "scatterChart", title, id);
}

function createFunnelChartVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "funnel", title, id);
}

function createTreemapVisual(x: number, y: number, width: number, height: number, title: string) {
    const id = Math.floor(Math.random() * 1000000);
    return createGenericVisual(x, y, width, height, "treemap", title, id);
}

function createGenericVisual(x: number, y: number, width: number, height: number, visualType: string, title: string, id: number) {
    return {
        "x": x,
        "y": y,
        "z": 2000 + id,
        "width": width,
        "height": height,
        "config": JSON.stringify({
            "name": `${visualType}_${id}`,
            "layouts": [
                {
                    "id": 0,
                    "position": {
                        "x": x,
                        "y": y,
                        "z": 2000 + id,
                        "width": width,
                        "height": height
                    }
                }
            ],
            "singleVisual": {
                "visualType": visualType,
                "objects": {
                    "title": [
                        {
                            "properties": {
                                "text": {
                                    "expr": {
                                        "Literal": {
                                            "Value": `'${title}'`
                                        }
                                    }
                                },
                                "fontSize": {
                                    "expr": {
                                        "Literal": {
                                            "Value": "12D"
                                        }
                                    }
                                }
                            }
                        }
                    ]
                }
            }
        })
    };
}

// Run the generator
generatePBITTemplate().catch(console.error);

