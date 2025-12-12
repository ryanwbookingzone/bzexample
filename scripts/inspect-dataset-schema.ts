import { getFabricClient, FABRIC_DATASETS } from '../src/lib/fabric-xmla-client';

async function inspectSchema() {
    console.log('🔍 Connecting to Fabric XMLA Endpoint...');
    const client = getFabricClient();

    try {
        // Use Dataset Name, not ID, for executeDaxQuery as per the class definition
        const datasetName = FABRIC_DATASETS.BI_REPORTING.name;
        console.log(`📂 Inspecting Dataset: ${datasetName}`);

        // 1. List Tables
        console.log('\n--- Querying Tables ---');
        const tablesQuery = `
            SELECT 
                [ID], [Name], [Description]
            FROM $SYSTEM.TMSCHEMA_TABLES
            ORDER BY [Name]
        `;
        const tables = await client.executeDaxQuery(datasetName, tablesQuery);
        console.log(`📋 Tables Found: ${tables.length}`);
        tables.forEach((t: any) => console.log(` - ${t.Name} (ID: ${t.ID})`));

        // 2. List Measures (Limit to 50 to avoid huge output)
        console.log('\n--- Querying Measures (Top 50) ---');
        const measuresQuery = `
            SELECT TOP 50
                [TableID], [Name], [Expression], [Description]
            FROM $SYSTEM.TMSCHEMA_MEASURES
            ORDER BY [Name]
        `;
        const measures = await client.executeDaxQuery(datasetName, measuresQuery);
        console.log(`zj Measures Found: ${measures.length}`);
        measures.forEach((m: any) => {
            const table = tables.find((t: any) => t.ID === m.TableID);
            const tableName = table ? table.Name : 'Unknown';
            console.log(` - [${tableName}].[${m.Name}]`);
        });

        // 3. Check for specific columns in 'bookingaddons'
        console.log('\n--- Checking for Columns in bookingaddons ---');
        // Find bookingaddons table ID
        const bookingaddonsTable = tables.find((t: any) => t.Name === 'bookingaddons');
        if (bookingaddonsTable) {
            const columnsQuery = `
                SELECT 
                    [Name]
                FROM $SYSTEM.TMSCHEMA_COLUMNS
                WHERE [TableID] = ${bookingaddonsTable.ID}
            `;
            const columns = await client.executeDaxQuery(datasetName, columnsQuery);
            console.log(`🔎 Columns in 'bookingaddons':`);
            columns.forEach((c: any) => console.log(` - ${c.Name}`));
        } else {
            console.log('❌ Table "bookingaddons" not found.');
        }

        // 4. Check for 'Key Measures' table specifically
        console.log('\n--- Checking for Key Measures table ---');
        const keyMeasuresTable = tables.find((t: any) => t.Name === 'Key Measures');
        if (keyMeasuresTable) {
             console.log(`✅ 'Key Measures' table found (ID: ${keyMeasuresTable.ID})`);
             const keyMeasures = await client.executeDaxQuery(datasetName, `
                SELECT [Name], [Expression] FROM $SYSTEM.TMSCHEMA_MEASURES WHERE [TableID] = ${keyMeasuresTable.ID}
             `);
             console.log('   Measures in Key Measures:');
             keyMeasures.forEach((m: any) => console.log(`   - ${m.Name}`));
        } else {
            console.log("❌ 'Key Measures' table NOT found.");
        }

    } catch (error) {
        console.error('❌ Error inspecting schema:', error);
    }
}

inspectSchema();
