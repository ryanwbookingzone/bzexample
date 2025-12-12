import { getFabricClient, FABRIC_DATASETS } from '../src/lib/fabric-xmla-client';
import * as fs from 'fs/promises';
import * as path from 'path';

async function analyzeSchema() {
  console.log('🚀 Starting Schema Extraction & Analysis...');
  const client = getFabricClient();
  const dataset = FABRIC_DATASETS.BI_REPORTING.name;
  
  const schemaAnalysis: any = {
    timestamp: new Date().toISOString(),
    dataset: dataset,
    tables: [],
    measures: [],
    relationships: [],
    columns: []
  };

  try {
    // 1. Get Tables
    try {
      console.log('📥 Fetching Tables...');
      schemaAnalysis.tables = await client.executeDaxQuery(dataset, `
        SELECT [ID], [Name], [Description] FROM $SYSTEM.TMSCHEMA_TABLES
      `);
      console.log(`   ✅ Got ${schemaAnalysis.tables.length} tables`);
    } catch (e: any) {
      console.error('   ⚠️ Failed to fetch Tables:', e.message);
    }

    // 2. Get Measures
    try {
      console.log('📥 Fetching Measures...');
      schemaAnalysis.measures = await client.executeDaxQuery(dataset, `
        SELECT [TableID], [Name], [Expression], [Description], [FormatString] 
        FROM $SYSTEM.TMSCHEMA_MEASURES
      `);
      console.log(`   ✅ Got ${schemaAnalysis.measures.length} measures`);
    } catch (e: any) {
      console.error('   ⚠️ Failed to fetch Measures:', e.message);
    }

    // 3. Get Columns (Simplified / Skipped if needed)
    // Skipping for now to ensure we get the core logic analysis first
    /*
    try {
      console.log('📥 Fetching Columns...');
      schemaAnalysis.columns = await client.executeDaxQuery(dataset, `
        SELECT [TableID], [Name] FROM $SYSTEM.TMSCHEMA_COLUMNS
      `);
      console.log(`   ✅ Got ${schemaAnalysis.columns.length} columns`);
    } catch (e: any) {
      console.error('   ⚠️ Failed to fetch Columns:', e.message);
    }
    */

    // Save to file for analysis
    const outputPath = path.join(process.cwd(), 'docs', 'CURRENT_DATASET_SCHEMA.json');
    await fs.writeFile(outputPath, JSON.stringify(schemaAnalysis, null, 2));

    console.log(`\n✅ Schema extracted to ${outputPath}`);
    
  } catch (error) {
    console.error('❌ Analysis Failed:', error);
  }
}

analyzeSchema();