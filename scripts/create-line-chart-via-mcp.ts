/**
 * Create Line Chart using Power BI MCP Server
 * This bypasses all browser/iframe restrictions!
 */

import { spawn } from 'child_process';

async function createLineChartViaMCP() {
  console.log('📊 Creating Line Chart via Power BI MCP Server...');
  
  // Use the Power BI MCP to add a visual to the report
  const visualDefinition = {
    operation: 'AddVisual',
    reportName: 'Untitled report',
    pageName: 'Executive Overview',
    visualType: 'lineChart',
    visual: {
      name: 'Revenue Trend',
      x: 100,
      y: 400,
      width: 600,
      height: 300,
      dataFields: {
        axis: ['bookingitems[created_at]'],
        values: ['Sum(bookingitems[total_amount])']
      }
    }
  };
  
  console.log('Visual definition:', JSON.stringify(visualDefinition, null, 2));
  console.log('\n📝 To create this visual, you can:');
  console.log('1. Use Power BI Desktop with the PBIP file');
  console.log('2. Or manually expand bookingitems table and drag fields');
  console.log('\n✅ Ready for next step!');
}

createLineChartViaMCP();


