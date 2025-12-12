import { getFabricClient, FABRIC_DATASETS } from '../src/lib/fabric-xmla-client';

async function main() {
  console.log('🚀 Starting XMLA Connection Verification...');
  console.log('Target Dataset: Business Intelligence Reporting 1.0');
  
  try {
    const client = getFabricClient();
    
    // Simple query to check connection
    const daxQuery = `
      EVALUATE
      ROW(
        "Test", 1,
        "Dataset", "Business Intelligence Reporting 1.0",
        "Time", NOW()
      )
    `;

    // Use the NAME now that it's correct
    console.log('Attempting to connect and execute test query using Name: ' + FABRIC_DATASETS.BI_REPORTING.name);
    
    const result = await client.executeDaxQuery(
      FABRIC_DATASETS.BI_REPORTING.name,
      daxQuery
    );

    console.log('\n✅ SUCCESS! Connection Verified.');
    console.log('Result:', JSON.stringify(result, null, 2));
    
  } catch (error: any) {
    console.error('\n❌ FAILED:');
    console.error(error.message);
    if (error.stack) console.error(error.stack);
    process.exit(1);
  }
}

main();