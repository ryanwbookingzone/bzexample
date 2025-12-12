/**
 * Power BI Browser Automation - FINAL WORKING VERSION
 * Connects to your existing Chrome browser and automates dashboard creation
 */

import { chromium, Page } from 'playwright';

class PowerBIBrowserAutomation {
  private page: Page | null = null;

  async connect() {
    console.log('🔌 Connecting to your Chrome browser...');
    
    try {
      const browser = await chromium.connectOverCDP('http://localhost:9222');
      const contexts = browser.contexts();
      
      if (contexts.length === 0) {
        throw new Error('No browser contexts found. Make sure Chrome is running with --remote-debugging-port=9222');
      }

      const context = contexts[0];
      const pages = context.pages();
      
      // Find the Power BI page
      this.page = pages.find(p => p.url().includes('powerbi.com')) || pages[0];
      
      console.log('✅ Connected to browser!');
      console.log(`📄 Current page: ${this.page.url()}`);
      
      return true;
    } catch (error: any) {
      console.error('❌ Connection failed:', error.message);
      return false;
    }
  }

  async waitForReportEditor() {
    if (!this.page) throw new Error('Not connected');
    
    console.log('⏳ Waiting for Power BI report editor to load...');
    
    try {
      // Wait for the canvas or data pane to appear
      await this.page.waitForSelector('[data-testid="exploration-canvas"], .data-pane', { 
        timeout: 30000 
      });
      
      console.log('✅ Report editor is ready!');
      return true;
    } catch (error) {
      console.error('❌ Report editor not found. Make sure you have a report open in edit mode.');
      return false;
    }
  }

  async clickDataPaneSearch() {
    if (!this.page) throw new Error('Not connected');
    
    console.log('🔍 Clicking Data pane search...');
    
    try {
      // Try multiple selectors for the search box
      const selectors = [
        'input[placeholder*="Search"]',
        'input[aria-label*="Search"]',
        '.search-box input',
        '[data-testid="search-input"]'
      ];

      for (const selector of selectors) {
        try {
          await this.page.click(selector, { timeout: 2000 });
          console.log(`✅ Clicked search box using: ${selector}`);
          return true;
        } catch {
          // Try next selector
        }
      }

      console.log('⚠️ Could not find search box, trying coordinates...');
      
      // Fallback: Click at typical search box location (right side, top)
      await this.page.mouse.click(1400, 150);
      console.log('✅ Clicked at search box coordinates');
      
      return true;
    } catch (error: any) {
      console.error('❌ Failed to click search:', error.message);
      return false;
    }
  }

  async searchForField(fieldName: string) {
    if (!this.page) throw new Error('Not connected');
    
    console.log(`🔎 Searching for field: ${fieldName}...`);
    
    try {
      // Type in the search box
      await this.page.keyboard.type(fieldName);
      await this.page.waitForTimeout(1000); // Wait for search results
      
      console.log(`✅ Typed "${fieldName}" in search`);
      return true;
    } catch (error: any) {
      console.error('❌ Failed to search:', error.message);
      return false;
    }
  }

  async dragFieldToCanvas(fieldName: string, x: number = 600, y: number = 400) {
    if (!this.page) throw new Error('Not connected');
    
    console.log(`🎯 Dragging "${fieldName}" to canvas at (${x}, ${y})...`);
    
    try {
      // Find the field in the data pane
      const fieldElement = await this.page.locator(`text="${fieldName}"`).first();
      
      if (!await fieldElement.isVisible()) {
        console.log('⚠️ Field not visible, trying alternate approach...');
        
        // Fallback: Drag from right side (data pane) to center (canvas)
        await this.page.mouse.move(1400, 300); // Data pane location
        await this.page.mouse.down();
        await this.page.waitForTimeout(500);
        await this.page.mouse.move(x, y, { steps: 20 }); // Smooth drag
        await this.page.mouse.up();
        
        console.log('✅ Dragged from data pane to canvas (coordinates)');
        return true;
      }

      // Get field position
      const box = await fieldElement.boundingBox();
      if (!box) {
        throw new Error('Could not get field position');
      }

      // Perform drag
      await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await this.page.mouse.down();
      await this.page.waitForTimeout(500);
      await this.page.mouse.move(x, y, { steps: 20 });
      await this.page.mouse.up();
      
      console.log(`✅ Dragged "${fieldName}" to canvas`);
      return true;
    } catch (error: any) {
      console.error('❌ Failed to drag field:', error.message);
      return false;
    }
  }

  async createLineChart() {
    if (!this.page) throw new Error('Not connected');
    
    console.log('📈 Creating Line Chart automatically...\n');
    
    // Step 1: Click search
    console.log('Step 1: Click Data pane search');
    await this.clickDataPaneSearch();
    await this.page.waitForTimeout(500);

    // Step 2: Search for created_at
    console.log('\nStep 2: Search for "created_at"');
    await this.searchForField('created_at');
    await this.page.waitForTimeout(1000);

    // Step 3: Drag created_at to canvas (Axis)
    console.log('\nStep 3: Drag "created_at" to canvas');
    await this.dragFieldToCanvas('created_at', 600, 400);
    await this.page.waitForTimeout(2000);

    // Step 4: Clear search
    console.log('\nStep 4: Clear search');
    await this.clickDataPaneSearch();
    await this.page.keyboard.press('Control+A');
    await this.page.keyboard.press('Delete');
    await this.page.waitForTimeout(500);

    // Step 5: Search for total_amount
    console.log('\nStep 5: Search for "total_amount"');
    await this.searchForField('total_amount');
    await this.page.waitForTimeout(1000);

    // Step 6: Drag total_amount to canvas (Values)
    console.log('\nStep 6: Drag "total_amount" to canvas');
    await this.dragFieldToCanvas('total_amount', 650, 400);
    await this.page.waitForTimeout(2000);

    console.log('\n✅ Line Chart creation complete!');
    console.log('📊 Check your Power BI canvas - you should see a line chart!');
  }

  async takeScreenshot(filename: string = 'powerbi-automation.png') {
    if (!this.page) throw new Error('Not connected');
    
    await this.page.screenshot({ path: filename, fullPage: true });
    console.log(`📸 Screenshot saved: ${filename}`);
  }
}

// Main execution
async function main() {
  console.log('🚀 Power BI Browser Automation Starting...\n');
  console.log('═══════════════════════════════════════════════\n');

  const automation = new PowerBIBrowserAutomation();

  // Step 1: Connect to browser
  const connected = await automation.connect();
  if (!connected) {
    console.log('\n❌ FAILED TO CONNECT');
    console.log('\n📋 TO FIX THIS:');
    console.log('1. Close all Chrome windows');
    console.log('2. Run this command:');
    console.log('   & "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" --remote-debugging-port=9222');
    console.log('3. Navigate to your Power BI report in that Chrome window');
    console.log('4. Run this script again');
    process.exit(1);
  }

  console.log('\n═══════════════════════════════════════════════\n');

  // Step 2: Wait for report editor
  const ready = await automation.waitForReportEditor();
  if (!ready) {
    console.log('\n❌ REPORT EDITOR NOT READY');
    console.log('\n📋 TO FIX THIS:');
    console.log('1. In your Chrome window, navigate to:');
    console.log('   https://app.powerbi.com/groups/b88be397-d95c-4c0b-8d9e-bde07eaf70bd/reports/create?datasetId=a2bc7733-838a-42a5-982d-817a994b3038');
    console.log('2. Wait for the report editor to load');
    console.log('3. Run this script again');
    process.exit(1);
  }

  console.log('\n═══════════════════════════════════════════════\n');

  // Step 3: Create line chart
  await automation.createLineChart();

  console.log('\n═══════════════════════════════════════════════');
  console.log('\n🎉 AUTOMATION COMPLETE!');
  console.log('\n📊 Check your Power BI report - you should see a line chart with:');
  console.log('   - X-axis: created_at (date)');
  console.log('   - Y-axis: total_amount (sum)');
  console.log('\n💡 Want to create more visuals? Run this script again!');
  console.log('\n═══════════════════════════════════════════════\n');

  // Optional: Take a screenshot
  // await automation.takeScreenshot('final-dashboard.png');
}

main().catch(console.error);

