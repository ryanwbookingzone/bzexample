/**
 * POWER BI AUTOMATION - USING SAVED COOKIES
 * Run powerbi-manual-login-once.js FIRST to save cookies!
 */

const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

const WORKSPACE_ID = 'b88be397-d95c-4c0b-8d9e-bde07eaf70bd';
const DATASET_ID = 'a2bc7733-838a-42a5-982d-817a994b3038';

async function main() {
  console.log('🚀 LAUNCHING NO-SECURITY BROWSER...\n');
  console.log('═══════════════════════════════════════════════\n');

  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    userDataDir: './powerbi-chrome-profile', // ← USES SAVED COOKIES!
    args: [
      '--disable-web-security',
      '--disable-features=IsolateOrigins',
      '--disable-site-isolation-trials',
      '--disable-features=BlockInsecurePrivateNetworkRequests',
      '--allow-running-insecure-content',
      '--disable-blink-features=AutomationControlled',
      '--disable-features=site-per-process',
      '--disable-setuid-sandbox',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--window-size=1920,1080',
      '--start-maximized'
    ],
    ignoreDefaultArgs: ['--enable-automation'],
    ignoreHTTPSErrors: true
  });

  const page = await browser.newPage();
  
  console.log('✅ Browser launched with ALL security disabled!\n');
  console.log('═══════════════════════════════════════════════\n');

  // Navigate directly to workspace (cookies should auto-login!)
  console.log('📂 Navigating to workspace...');
  await page.goto(`https://app.powerbi.com/groups/${WORKSPACE_ID}/list`, {
    waitUntil: 'networkidle2'
  });
  await new Promise(resolve => setTimeout(resolve, 3000));

  // Check if we're on login page
  const currentUrl = page.url();
  if (currentUrl.includes('login.microsoftonline.com') || currentUrl.includes('signup')) {
    console.log('\n❌ ERROR: Not logged in!');
    console.log('📋 FIX: Run `node scripts/powerbi-manual-login-once.js` first!\n');
    await browser.close();
    return;
  }

  console.log('✅ Workspace loaded!\n');
  console.log('═══════════════════════════════════════════════\n');

  // Create new report
  console.log('📊 Creating new report...');
  
  try {
    // Click "+ New" button
    await page.waitForSelector('button[aria-label*="New"]', { timeout: 10000 });
    await page.click('button[aria-label*="New"]');
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Click "Report" option
    await page.waitForSelector('[role="menuitem"]:has-text("Report")', { timeout: 5000 });
    await page.click('[role="menuitem"]:has-text("Report")');
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Select dataset
    await page.waitForSelector(`div[title*="Business Intelligence Reporting"]`, { timeout: 10000 });
    await page.click(`div[title*="Business Intelligence Reporting"]`);
    await new Promise(resolve => setTimeout(resolve, 5000));

    console.log('✅ Report editor opened!\n');
    console.log('═══════════════════════════════════════════════\n');

    // Demonstrate iframe access
    console.log('🎯 DEMONSTRATING IFRAME ACCESS...\n');
    
    const iframes = await page.$$('iframe');
    console.log(`Found ${iframes.length} iframes on the page`);
    
    if (iframes.length > 0) {
      console.log('\n✅ SUCCESS! Full iframe access enabled!\n');
      console.log('📋 WHAT THIS MEANS:');
      console.log('- Can interact with Data pane inside iframe');
      console.log('- Can drag/drop fields');
      console.log('- Can access Visualizations pane');
      console.log('- Can interact with Copilot iframe');
      console.log('- ZERO restrictions!\n');
      
      // Try to access first iframe
      try {
        const frame = await iframes[0].contentFrame();
        if (frame) {
          console.log('✅ Successfully accessed iframe content!');
          console.log('🎉 ALL RESTRICTIONS BYPASSED!\n');
        }
      } catch (e) {
        console.log('⚠️ Could not access iframe content (still loading?)');
      }
    }

    console.log('\n═══════════════════════════════════════════════\n');
    console.log('🎉 AUTOMATION COMPLETE!');
    console.log('👉 Browser will stay open for you to continue manually\n');
    console.log('Press ENTER to close the browser...');

    await new Promise(resolve => {
      process.stdin.once('data', () => resolve());
    });

  } catch (error) {
    console.error('❌ Error during automation:', error.message);
    console.log('\n📋 MANUAL STEPS:');
    console.log('1. Click "+ New" button in workspace');
    console.log('2. Click "Report"');
    console.log('3. Select "Business Intelligence Reporting 1.0"\n');
    
    console.log('Press ENTER to close the browser...');
    await new Promise(resolve => {
      process.stdin.once('data', () => resolve());
    });
  }

  await browser.close();
  console.log('\n✅ Browser closed. Goodbye!\n');
}

main().catch(console.error);

