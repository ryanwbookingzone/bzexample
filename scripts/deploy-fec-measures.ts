import { getFabricClient, FABRIC_DATASETS } from '../src/lib/fabric-xmla-client';

async function deployMeasures() {
  console.log('🚀 Starting Deployment of C-Suite KPIs...');
  const client = getFabricClient();
  const dataset = FABRIC_DATASETS.BI_REPORTING.name;

  // C# Script for Tabular Editor to create the measures
  const script = `
using System.Linq;

// 1. Ensure "Key Measures" table exists
var table = Model.Tables.FirstOrDefault(t => t.Name == "Key Measures");
if (table == null) {
    table = Model.AddTable("Key Measures");
    // Add a hidden dummy calculated column to make it a valid table
    var col = table.AddCalculatedColumn("Dummy", "0");
    col.IsHidden = true;
}

// 2. Define Measures (Metadata)
var measures = new[] {
    new { Name = "Total Revenue Unified", Expression = "[Total Sales] + SUM(bookingitemdetail[allocation])", Format = "$#,0.00", Desc = "Combined revenue from Square (POS) and BookingZone (Parties)" },
    // new { Name = "Total Guests Unified", Expression = "[Total Guests] + SUM('square transaction'[guest_count])", Format = "#,0", Desc = "Combined guest count from Parties and POS transactions" },
    // new { Name = "PerCap", Expression = "DIVIDE([Total Revenue Unified], [Total Guests Unified], 0)", Format = "$#,0.00", Desc = "Average revenue per guest (Per Capita Spending)" },
    // new { Name = "Labor Cost Total", Expression = "SUMX('square employee_wage', 'square employee_wage'[hourly_rate] * RELATED('square shift'[hours_worked]))", Format = "$#,0.00", Desc = "Total estimated labor cost from Square shifts" },
    // new { Name = "Labor Percentage", Expression = "DIVIDE([Labor Cost Total], [Total Revenue Unified], 0)", Format = "0.00%", Desc = "Labor cost as percentage of revenue (Target: <25%)" },
    // new { Name = "Sales Per Labor Hour (SPLH)", Expression = "DIVIDE([Total Revenue Unified], SUM('square shift'[hours_worked]), 0)", Format = "$#,0.00", Desc = "Revenue generated per hour of labor deployed" },
    new { Name = "Party Upsell Rate", Expression = "DIVIDE(CALCULATE(DISTINCTCOUNT(bookings[id]), bookingaddons[price] > 0), DISTINCTCOUNT(bookings[id]), 0)", Format = "0.00%", Desc = "Percentage of parties that purchased at least one add-on" }
};

// 3. Create/Update Measures
foreach (var m in measures) {
    var measure = table.Measures.FirstOrDefault(x => x.Name == m.Name);
    if (measure == null) {
        measure = table.AddMeasure(m.Name);
    }
    measure.Expression = m.Expression;
    measure.FormatString = m.Format;
    measure.Description = m.Desc;
}
`;

  try {
    console.log('📤 Sending TOM Script to Fabric...');
    const output = await client.executeScript(dataset, script);
    console.log('\n✅ Deployment Success!');
    console.log('   Output:', output);
  } catch (error: any) {
    console.error('\n❌ Deployment Failed:', error.message);
    process.exit(1);
  }
}

deployMeasures();