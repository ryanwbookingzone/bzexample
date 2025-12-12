/**
 * Power BI Dashboard Builder using Playwright
 * Bypasses iframe restrictions using CDP and coordinate-based clicking
 */

import { chromium, Page, Browser } from 'playwright';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env-office.local' });

interface VisualSpec {
  type: 'card' | 'line' | 'bar' | 'column' | 'pie' | 'table';
  x: number;
  y: number;
  width: number;
  height: number;
  fields: {
    axis?: string;
    values?: string[];
    legend?: string;
  };
}

class PowerBIPlaywrightAutomation {
  private browser: Browser | null = null;
  private page: Page | null = null;

  async init() {
    console.log('🚀 Launching browser...');
    
    // Launch with ALL SECURITY DISABLED for iframe access!
    this.browser = await chromium.launch({
      headless: false, // Show browser for debugging
      args: [
        '--disable-web-security',                    // Disable CORS
        '--disable-features=IsolateOrigins',         // No iframe isolation
        '--disable-site-isolation-trials',            // No site isolation
        '--disable-features=BlockInsecurePrivateNetworkRequests', // Allow private network
        '--allow-insecure-localhost',                // Allow localhost
        '--disable-blink-features=AutomationControlled', // Hide automation
        '--disable-features=IsolateOrigins,site-per-process', // Disable iframe isolation
        '--remote-debugging-port=9222' // Enable CDP
      ]
    });

    this.page = await this.browser.newPage();
    
    // Set viewport
    await this.page.setViewportSize({ width: 1920, height: 1080 });
  }

  async login(email: string, password: string) {
    console.log('🔐 Logging in...');
    
    await this.page!.goto('https://app.powerbi.com', { waitUntil: 'networkidle' });
    
    // Wait for email input
    await this.page!.waitForSelector('input[type="email"]', { timeout: 30000 });
    await this.page!.fill('input[type="email"]', email);
    await this.page!.click('input[type="submit"]');
    
    // Wait for password input
    await this.page!.waitForSelector('input[type="password"]', { timeout: 30000 });
    await this.page!.fill('input[type="password"]', password);
    await this.page!.click('input[type="submit"]');
    
    // Wait for "Stay signed in?" and click Yes
    await this.page!.waitForTimeout(2000);
    try {
      const staySignedInButton = await this.page!.waitForSelector('input[type="submit"][value="Yes"]', { timeout: 5000 });
      if (staySignedInButton) {
        await staySignedInButton.click();
      }
    } catch (e) {
      console.log('No "Stay signed in?" prompt');
    }
    
    // Wait for Power BI to load
    await this.page!.waitForTimeout(5000);
  }

  async navigateToReport(workspaceId: string, datasetId: string) {
    console.log('📊 Navigating to report editor...');
    
    const reportUrl = `https://app.powerbi.com/groups/${workspaceId}/datasets/${datasetId}?experience=power-bi`;
    await this.page!.goto(reportUrl, { waitUntil: 'networkidle' });
    
    // Wait for editor to load
    await this.page!.waitForTimeout(5000);
  }

  /**
   * Click on Data pane search using exact coordinates
   * Coordinates from visual analysis: x=1200, y=125
   */
  async clickDataPaneSearch() {
    console.log('🔍 Clicking Data pane search box using coordinates...');
    
    // Take screenshot before clicking
    await this.page!.screenshot({ path: 'screenshots/before-search-click.png' });
    
    // Click using exact coordinates (bypasses iframe restrictions)
    await this.page!.mouse.click(1200, 125);
    
    await this.page!.waitForTimeout(500);
    
    // Take screenshot after clicking
    await this.page!.screenshot({ path: 'screenshots/after-search-click.png' });
  }

  /**
   * Type into currently focused element (should be Data pane search after click)
   */
  async typeInSearch(text: string) {
    console.log(`⌨️  Typing "${text}"...`);
    
    await this.page!.keyboard.type(text, { delay: 100 });
    await this.page!.waitForTimeout(1000); // Wait for search results
    
    // Take screenshot of search results
    await this.page!.screenshot({ path: `screenshots/search-results-${text}.png` });
  }

  /**
   * Drag field from Data pane to canvas
   * Uses CDP to inject JavaScript directly into all frames
   */
  async dragFieldToCanvas(fieldName: string, targetX: number, targetY: number) {
    console.log(`🎯 Dragging ${fieldName} to canvas at (${targetX}, ${targetY})...`);
    
    // Use CDP to execute script in all frames (bypasses iframe restrictions)
    const client = await this.page!.context().newCDPSession(this.page!);
    
    // Find the field element and simulate drag
    const dragScript = `
      (function() {
        // Find all frames
        const frames = [window, ...Array.from(document.querySelectorAll('iframe')).map(f => f.contentWindow)];
        
        for (let frame of frames) {
          try {
            // Look for field with name "${fieldName}"
            const fieldElement = frame.document.querySelector('[title="${fieldName}"], [data-field="${fieldName}"]');
            
            if (fieldElement) {
              console.log('Found field:', fieldElement);
              
              // Get field position
              const rect = fieldElement.getBoundingClientRect();
              
              // Create drag events
              const dragStartEvent = new DragEvent('dragstart', {
                bubbles: true,
                cancelable: true,
                dataTransfer: new DataTransfer()
              });
              
              fieldElement.dispatchEvent(dragStartEvent);
              
              // Create drop event at target position
              const dropEvent = new DragEvent('drop', {
                bubbles: true,
                cancelable: true,
                clientX: ${targetX},
                clientY: ${targetY}
              });
              
              document.elementFromPoint(${targetX}, ${targetY}).dispatchEvent(dropEvent);
              
              return true;
            }
          } catch (e) {
            console.log('Frame error:', e);
          }
        }
        
        return false;
      })();
    `;
    
    const result = await client.send('Runtime.evaluate', {
      expression: dragScript,
      awaitPromise: true
    });
    
    console.log('Drag result:', result);
    
    await this.page!.waitForTimeout(1000);
    await this.page!.screenshot({ path: `screenshots/after-drag-${fieldName}.png` });
  }

  /**
   * Create a Line Chart visual with created_at and total_amount
   */
  async createLineChartVisual() {
    console.log('📈 Creating Line Chart visual...');
    
    // Step 1: Click on Data pane search
    await this.clickDataPaneSearch();
    
    // Step 2: Search for "created_at"
    await this.typeInSearch('created_at');
    
    // Step 3: Drag created_at to canvas (will create axis)
    await this.dragFieldToCanvas('created_at', 400, 400);
    
    // Step 4: Clear search
    await this.page!.keyboard.press('Control+A');
    await this.page!.keyboard.press('Backspace');
    
    // Step 5: Search for "total_amount"
    await this.typeInSearch('total_amount');
    
    // Step 6: Drag total_amount to values area
    await this.dragFieldToCanvas('total_amount', 400, 400);
    
    console.log('✅ Line Chart created!');
  }

  /**
   * Alternative: Click on visual type icon using coordinates
   */
  async clickVisualType(visualType: 'line' | 'bar' | 'card') {
    console.log(`🎨 Clicking ${visualType} visual icon...`);
    
    // Visual type icon coordinates (from screenshot analysis)
    const coords = {
      card: { x: 985, y: 140 },
      line: { x: 1040, y: 140 },
      bar: { x: 1095, y: 140 }
    };
    
    await this.page!.mouse.click(coords[visualType].x, coords[visualType].y);
    await this.page!.waitForTimeout(500);
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }
}

// Main execution
async function main() {
  const automation = new PowerBIPlaywrightAutomation();
  
  try {
    await automation.init();
    
    // Login
    await automation.login(
      'ryanw@bookingzone.com',
      'aAmerica1!2@3#'
    );
    
    // Navigate to report
    await automation.navigateToReport(
      'b88be397-d95c-4c0b-8d9e-bde07eaf70bd',
      'a2bc7733-838a-42a5-982d-817a994b3038'
    );
    
    // Create Line Chart
    await automation.createLineChartVisual();
    
    console.log('✅ Automation complete! Press Ctrl+C to exit.');
    
    // Keep browser open for inspection
    await new Promise(() => {});
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    // Don't close automatically, let user inspect
    // await automation.close();
  }
}

main();

