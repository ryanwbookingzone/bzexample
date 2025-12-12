import { getFabricClient, FABRIC_DATASETS } from '../src/lib/fabric-xmla-client';

async function verifyColumns() {
  const client = getFabricClient();
  const dataset = FABRIC_DATASETS.BI_REPORTING.name;

  console.log(`🔍 Verifying critical columns in ${dataset}...`);

  const tablesToCheck = [
    { name: 'square transaction', columns: ['guest_count'] },
    { name: 'square employee_wage', columns: ['hourly_rate'] },
    { name: 'square shift', columns: ['hours_worked'] },
    { name: 'bookingaddons', columns: ['price', 'addOnName', 'Host Display Name'] }
  ];

  for (const table of tablesToCheck) {
    try {
      // Query to check if columns exist for the specific table
      // We get the Table ID first
      const tableIdQuery = `SELECT [ID] FROM $SYSTEM.TMSCHEMA_TABLES WHERE [Name] = '${table.name}'`;
      const tableIdResult = await client.executeDaxQuery(dataset, tableIdQuery);
      
      if (!tableIdResult || tableIdResult.length === 0) {
        console.error(`❌ Table '${table.name}' NOT FOUND.`);
        continue;
      }

      const tableId = tableIdResult[0].ID;
      
      // Now get columns for this table
      const columnsQuery = `SELECT [Name] FROM $SYSTEM.TMSCHEMA_COLUMNS WHERE [TableID] = ${tableId}`;
      const columnsResult = await client.executeDaxQuery(dataset, columnsQuery);
      const existingColumns = columnsResult.map((c: any) => c.Name);

      console.log(`\n📋 Table: '${table.name}' (ID: ${tableId})`);
      console.log(`   Found ${existingColumns.length} columns.`);

      for (const col of table.columns) {
        const exists = existingColumns.includes(col);
        if (exists) {
          console.log(`   ✅ Column '${col}' exists.`);
        } else {
          console.error(`   ❌ Column '${col}' MISSING! Available: ${existingColumns.slice(0, 5).join(', ')}...`);
        }
      }

    } catch (error: any) {
      console.error(`Error checking table '${table.name}':`, error.message);
    }
  }
}

verifyColumns();
