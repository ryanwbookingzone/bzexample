/**
 * Family Entertainment Center (FEC) Dashboard Builder
 * 
 * This script:
 * 1. Analyzes the Fabric dataset schema
 * 2. Uses Claude/Grok to understand FEC business context
 * 3. Generates a comprehensive management dashboard with TMDL
 */

import * as dotenv from 'dotenv';
import * as fs from 'fs/promises';
import * as path from 'path';
import Anthropic from '@anthropic-ai/sdk';
import { FabricXMLAClient } from '../src/lib/fabric-xmla-client';

// Load credentials from fabric-credentials.env
dotenv.config({ path: 'fabric-credentials.env' });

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
    dataRoles: any;
    position: { x: number; y: number; width: number; height: number };
}

async function analyzeFECDataset(): Promise<any> {
    console.log('🔍 Step 1: Analyzing Fabric dataset schema...\n');
    
    const client = new FabricXMLAClient(
        process.env.FABRIC_CLIENT_ID!,
        process.env.FABRIC_CLIENT_SECRET!,
        process.env.FABRIC_TENANT_ID!,
        process.env.FABRIC_WORKSPACE_NAME!,
        process.env.FABRIC_DATASET_NAME!
    );
    
    try {
        // Get full schema
        const schema = await client.getSchema();
        console.log(`✅ Schema retrieved:`);
        console.log(`   - Tables: ${schema.tables?.length || 0}`);
        console.log(`   - Total columns: ${schema.tables?.reduce((sum: number, t: any) => sum + (t.columns?.length || 0), 0) || 0}`);
        console.log(`   - Measures: ${schema.measures?.length || 0}\n`);
        
        // Save schema for reference
        await fs.mkdir('./temp', { recursive: true });
        await fs.writeFile(
            './temp/fec-dataset-schema.json',
            JSON.stringify(schema, null, 2)
        );
        console.log(`📄 Schema saved to: ./temp/fec-dataset-schema.json\n`);
        
        return schema;
    } catch (error: any) {
        console.error('❌ Schema retrieval failed:', error.message);
        throw error;
    }
}

async function generateFECDashboardSpec(schema: any): Promise<DashboardSpec> {
    console.log('🤖 Step 2: Using Claude to generate FEC dashboard specification...\n');
    
    const anthropic = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY!
    });
    
    // Prepare schema summary for Claude
    const schemaSummary = {
        tables: schema.tables?.map((t: any) => ({
            name: t.name,
            columns: t.columns?.map((c: any) => ({
                name: c.name,
                dataType: c.dataType,
                isKey: c.isKey
            }))
        })),
        measures: schema.measures?.map((m: any) => ({
            name: m.name,
            table: m.table,
            expression: m.expression
        }))
    };
    
    const response = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 8000,
        messages: [
            {
                role: 'user',
                content: `You are an expert Power BI consultant specializing in Family Entertainment Centers (FECs).

# CONTEXT
I have a Power BI dataset with the following schema:
${JSON.stringify(schemaSummary, null, 2)}

# TASK
Design a comprehensive FEC management dashboard with the following pages:

## Page 1: Executive Overview
KPIs and trends that a GM/Owner needs to see daily:
- Revenue metrics (daily, weekly, monthly)
- Customer counts and trends
- Occupancy rates
- Top performing attractions/activities
- Labor cost % of revenue

## Page 2: Revenue Analysis
Deep dive into revenue:
- Revenue by activity type (arcade, laser tag, bowling, food, etc.)
- Revenue by day of week and time of day
- Average transaction value
- Revenue per square foot
- Year-over-year comparisons

## Page 3: Customer Analytics
Understanding customer behavior:
- New vs returning customers
- Customer lifetime value
- Average party size
- Redemption rates (if arcade)
- Popular packages/combos

## Page 4: Operations Dashboard
Operational efficiency:
- Labor hours vs revenue
- Equipment utilization
- Wait times by attraction
- Staff scheduling effectiveness
- Maintenance tracking

# OUTPUT FORMAT
Return a JSON object with this structure:
{
  "reportName": "FEC Management Dashboard",
  "pages": [
    {
      "name": "ExecutiveOverview",
      "displayName": "Executive Overview",
      "visuals": [
        {
          "type": "card|barChart|lineChart|table|matrix|gauge|donut",
          "title": "Visual Title",
          "description": "What this shows",
          "dataRoles": {
            "values": ["[TableName].[MeasureName]"],
            "axis": ["[TableName].[ColumnName]"],
            "legend": ["[TableName].[ColumnName]"]
          },
          "position": {"x": 0, "y": 0, "width": 200, "height": 150}
        }
      ]
    }
  ],
  "newMeasuresNeeded": [
    {
      "name": "Total Revenue",
      "table": "Sales",
      "dax": "SUM(Sales[Amount])",
      "description": "Total revenue across all transactions"
    }
  ]
}

Use ONLY tables, columns, and measures from the schema I provided. If critical measures are missing, list them in "newMeasuresNeeded".

Focus on actionable insights for FEC operators. Be specific with visual types and positioning.`
            }
        ]
    });
    
    // Extract JSON from Claude's response
    const textContent = response.content.find(c => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
        throw new Error('No text response from Claude');
    }
    
    // Parse JSON from response (handle markdown code blocks)
    let jsonText = textContent.text;
    if (jsonText.includes('```json')) {
        jsonText = jsonText.split('```json')[1].split('```')[0].trim();
    } else if (jsonText.includes('```')) {
        jsonText = jsonText.split('```')[1].split('```')[0].trim();
    }
    
    const spec = JSON.parse(jsonText);
    
    console.log(`✅ Dashboard spec generated:`);
    console.log(`   - Pages: ${spec.pages?.length || 0}`);
    console.log(`   - Total visuals: ${spec.pages?.reduce((sum: number, p: any) => sum + (p.visuals?.length || 0), 0) || 0}`);
    console.log(`   - New measures needed: ${spec.newMeasuresNeeded?.length || 0}\n`);
    
    // Save spec for reference
    await fs.writeFile(
        './temp/fec-dashboard-spec.json',
        JSON.stringify(spec, null, 2)
    );
    console.log(`📄 Dashboard spec saved to: ./temp/fec-dashboard-spec.json\n`);
    
    return spec;
}

async function createMeasures(newMeasures: any[]): Promise<void> {
    if (!newMeasures || newMeasures.length === 0) {
        console.log('ℹ️ No new measures needed\n');
        return;
    }
    
    console.log(`🔧 Step 3: Creating ${newMeasures.length} new measures...\n`);
    
    const client = new FabricXMLAClient(
        process.env.FABRIC_CLIENT_ID!,
        process.env.FABRIC_CLIENT_SECRET!,
        process.env.FABRIC_TENANT_ID!,
        process.env.FABRIC_WORKSPACE_NAME!,
        process.env.FABRIC_DATASET_NAME!
    );
    
    for (const measure of newMeasures) {
        try {
            console.log(`   Creating: ${measure.name}`);
            
            // Generate TMSL for measure creation
            const tmsl = {
                createOrReplace: {
                    object: {
                        database: process.env.FABRIC_DATASET_NAME!,
                        table: measure.table,
                        measure: measure.name
                    },
                    measure: {
                        name: measure.name,
                        expression: measure.dax,
                        description: measure.description
                    }
                }
            };
            
            await client.executeTMSL(JSON.stringify(tmsl));
            console.log(`   ✅ ${measure.name} created`);
        } catch (error: any) {
            console.warn(`   ⚠️ Failed to create ${measure.name}: ${error.message}`);
        }
    }
    
    console.log('\n');
}

async function generateTMDL(spec: DashboardSpec): Promise<string> {
    console.log('📝 Step 4: Generating TMDL report definition...\n');
    
    let tmdl = `report "${spec.reportName}"\n`;
    tmdl += `  datasetReference = "${process.env.FABRIC_DATASET_NAME}"\n\n`;
    
    for (const page of spec.pages) {
        tmdl += `page "${page.name}"\n`;
        tmdl += `  displayName = "${page.displayName}"\n`;
        tmdl += `  width = 1280\n`;
        tmdl += `  height = 720\n\n`;
        
        for (let i = 0; i < page.visuals.length; i++) {
            const visual = page.visuals[i];
            tmdl += `  visual "${visual.type}_${i}"\n`;
            tmdl += `    type = ${visual.type}\n`;
            tmdl += `    title = "${visual.title}"\n`;
            tmdl += `    position\n`;
            tmdl += `      x = ${visual.position.x}\n`;
            tmdl += `      y = ${visual.position.y}\n`;
            tmdl += `      width = ${visual.position.width}\n`;
            tmdl += `      height = ${visual.position.height}\n`;
            
            if (visual.dataRoles) {
                tmdl += `    dataRoles\n`;
                
                if (visual.dataRoles.values) {
                    tmdl += `      values\n`;
                    for (const val of visual.dataRoles.values) {
                        tmdl += `        - field: ${val}\n`;
                    }
                }
                
                if (visual.dataRoles.axis) {
                    tmdl += `      axis\n`;
                    for (const ax of visual.dataRoles.axis) {
                        tmdl += `        - field: ${ax}\n`;
                    }
                }
                
                if (visual.dataRoles.legend) {
                    tmdl += `      legend\n`;
                    for (const leg of visual.dataRoles.legend) {
                        tmdl += `        - field: ${leg}\n`;
                    }
                }
            }
            
            tmdl += `\n`;
        }
    }
    
    // Save TMDL
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `./temp/FEC_Dashboard_${timestamp}.tmdl`;
    await fs.writeFile(filename, tmdl);
    
    console.log(`✅ TMDL generated: ${filename}\n`);
    
    return filename;
}

async function generateQuickStartGuide(tmdlPath: string, spec: DashboardSpec): Promise<void> {
    console.log('📋 Step 5: Generating quick start guide...\n');
    
    const guide = `# 🎯 FEC Management Dashboard - Quick Start Guide

## ✅ What Was Created

A **${spec.pages.length}-page Power BI dashboard** specifically designed for Family Entertainment Center (FEC) management, with:

${spec.pages.map((p, i) => `${i + 1}. **${p.displayName}** (${p.visuals.length} visuals)`).join('\n')}

**Total Visuals:** ${spec.pages.reduce((sum, p) => sum + p.visuals.length, 0)}

---

## 📊 Dashboard Pages Overview

${spec.pages.map(p => `
### ${p.displayName}

${p.visuals.map(v => `- **${v.title}** (${v.type}): ${(v as any).description || 'Key metric'}`).join('\n')}
`).join('\n')}

---

## 🚀 How to Use This Dashboard

### Option 1: Import TMDL into Power BI Desktop

1. **Create Project Structure:**
   \`\`\`
   FEC-Dashboard/
   ├── FEC-Dashboard.pbip
   └── FEC-Dashboard.Report/
       ├── definition.pbir
       └── definition/
           └── report.tmdl  ← Copy the generated TMDL here
   \`\`\`

2. **Create FEC-Dashboard.pbip:**
   \`\`\`json
   {
     "version": "1.0",
     "artifacts": [
       {
         "report": {
           "path": "FEC-Dashboard.Report",
           "displayName": "FEC Management Dashboard"
         }
       }
     ]
   }
   \`\`\`

3. **Create FEC-Dashboard.Report/definition.pbir:**
   \`\`\`json
   {
     "version": "1.0",
     "datasetReference": {
       "byConnection": {
         "connectionString": null,
         "pbiServiceModelId": null,
         "pbiModelVirtualServerName": "sobe_wowvirtualserver",
         "pbiModelDatabaseName": "${process.env.FABRIC_DATASET_NAME}",
         "name": "EntityDataSource",
         "connectionType": "pbiServiceXmlaStyleLive"
       }
     }
   }
   \`\`\`

4. **Copy TMDL:**
   \`\`\`bash
   copy "${path.basename(tmdlPath)}" "FEC-Dashboard.Report/definition/report.tmdl"
   \`\`\`

5. **Open in Power BI Desktop:**
   - Double-click \`FEC-Dashboard.pbip\`
   - Sign in to Power BI Service
   - Dashboard should load with all visuals

### Option 2: Use Advanced Automation (Recommended)

Run the advanced automation script we created:

\`\`\`bash
cd scripts
npx tsx advanced-fabric-automation.ts
\`\`\`

This will:
- Create all measures automatically
- Build visuals programmatically
- Export final PBIX

---

## 📈 Key Metrics Included

${(spec as any).newMeasuresNeeded?.map((m: any) => `
### ${m.name}
**Formula:** \`${m.dax}\`
**Purpose:** ${m.description}
`).join('\n') || 'All measures already exist in the dataset'}

---

## 🎨 Customization Tips

1. **Adjust Visual Positions**: Edit the TMDL file positions (x, y, width, height)
2. **Change Color Themes**: Add theme colors in Power BI Desktop
3. **Add Filters**: Use the Filters pane for date ranges, locations, etc.
4. **Create Bookmarks**: Save different views for different users
5. **Enable Mobile Layout**: Use Power BI Desktop mobile view editor

---

## 🔧 Troubleshooting

### "Cannot connect to dataset"
- Verify you're signed into Power BI Service
- Check dataset name matches: "${process.env.FABRIC_DATASET_NAME}"
- Ensure you have read permissions on the workspace

### "Measure not found"
- Run the measure creation script first
- Check measure names match exactly (case-sensitive)

### "Visual renders blank"
- Check that fields exist in the dataset
- Verify relationships are configured
- Try refreshing the dataset

---

## 📞 Next Steps

1. **Test the Dashboard**: Open in Power BI Desktop and verify all visuals render
2. **Publish to Service**: Publish to your workspace for team access
3. **Schedule Refresh**: Set up automatic data refresh (hourly/daily)
4. **Share with Team**: Grant viewer access to GM, managers, staff
5. **Create Alerts**: Set up data-driven alerts for key thresholds

---

## 🎯 FEC-Specific Insights

This dashboard is optimized for:
- **Daily Operations**: Monitor today's revenue, occupancy, staffing
- **Weekly Planning**: Identify busy days, adjust staffing
- **Monthly Reporting**: Track trends, compare to budget
- **Strategic Decisions**: Understand customer behavior, optimize pricing

---

**Generated:** ${new Date().toLocaleString()}
**Dataset:** ${process.env.FABRIC_DATASET_NAME}
**Workspace:** ${process.env.FABRIC_WORKSPACE_NAME}
`;
    
    await fs.writeFile('./FEC-DASHBOARD-QUICK-START.md', guide);
    console.log('✅ Quick start guide saved: ./FEC-DASHBOARD-QUICK-START.md\n');
}

async function main() {
    console.log(`
╔═══════════════════════════════════════════════════════════════════╗
║                                                                   ║
║   🎮 FAMILY ENTERTAINMENT CENTER DASHBOARD BUILDER               ║
║   AI-Powered Analysis + TMDL Generation                         ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝

`);
    
    try {
        // Step 1: Analyze dataset
        const schema = await analyzeFECDataset();
        
        // Step 2: Generate dashboard spec with Claude
        const spec = await generateFECDashboardSpec(schema);
        
        // Step 3: Create any new measures needed
        await createMeasures((spec as any).newMeasuresNeeded || []);
        
        // Step 4: Generate TMDL
        const tmdlPath = await generateTMDL(spec);
        
        // Step 5: Generate quick start guide
        await generateQuickStartGuide(tmdlPath, spec);
        
        console.log(`
╔═══════════════════════════════════════════════════════════════════╗
║                                                                   ║
║   ✅ FEC DASHBOARD GENERATION COMPLETE!                          ║
║                                                                   ║
║   📄 Files Created:                                              ║
║   • ${path.basename(tmdlPath)}                                   ║
║   • FEC-DASHBOARD-QUICK-START.md                                 ║
║   • temp/fec-dataset-schema.json                                 ║
║   • temp/fec-dashboard-spec.json                                 ║
║                                                                   ║
║   🚀 Next: Follow the quick start guide to import into          ║
║      Power BI Desktop or use the automation script.             ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝
`);
        
    } catch (error: any) {
        console.error('\n❌ Dashboard generation failed:', error.message);
        console.error(error.stack);
        process.exit(1);
    }
}

if (require.main === module) {
    main().catch(console.error);
}

export { analyzeFECDataset, generateFECDashboardSpec, generateTMDL };

