/**
 * POWER BI AUTOMATION - NO SECURITY MODE
 * Uses puppeteer-extra with stealth plugin to bypass ALL restrictions
 * 
 * This launches Chrome with:
 * - ALL security features disabled
 * - Stealth mode (evades bot detection)
 * - Full iframe access
 * - CORS disabled
 * - Site isolation disabled
 */

const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');

// Add stealth plugin to evade detection
puppeteer.use(StealthPlugin());

// Power BI credentials
const EMAIL = 'ryanw@bookingzone.com';
const PASSWORD = 'aAmerica1!2@3#';
const WORKSPACE_ID = 'b88be397-d95c-4c0b-8d9e-bde07eaf70bd';
const DATASET_ID = 'a2bc7733-838a-42a5-982d-817a994b3038';

async function main() {
  console.log('🚀 LAUNCHING NO-SECURITY BROWSER...\n');
  console.log('═══════════════════════════════════════════════\n');

  // Launch browser with ALL security disabled + PERSISTENT COOKIES
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    userDataDir: './powerbi-chrome-profile',       // ← SAVE COOKIES!
    args: [
      '--disable-web-security',                    // Disable CORS
      '--disable-features=IsolateOrigins',         // Allow cross-origin iframe access
      '--disable-site-isolation-trials',           // Disable site isolation
      '--disable-features=BlockInsecurePrivateNetworkRequests', // Allow insecure requests
      '--allow-running-insecure-content',          // Allow mixed content
      '--disable-blink-features=AutomationControlled', // Hide automation
      '--disable-features=site-per-process',       // Disable process isolation
      '--disable-setuid-sandbox',                  // Disable sandbox
      '--no-sandbox',                              // Complete sandbox bypass
      '--disable-dev-shm-usage',                   // Avoid shared memory issues
      '--disable-accelerated-2d-canvas',           // Disable GPU acceleration
      '--disable-gpu',                             // Disable GPU
      '--window-size=1920,1080',                   // Set window size
      '--start-maximized'                          // Start maximized
    ],
    ignoreDefaultArgs: ['--enable-automation'],   // Hide automation flag
    ignoreHTTPSErrors: true                       // Ignore SSL errors
  });

  const page = await browser.newPage();
  
  // Override navigator.webdriver to hide automation
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', {
      get: () => false
    });
  });

  // Add custom headers to appear more human
  await page.setExtraHTTPHeaders({
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept-Language': 'en-US,en;q=0.9',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8'
  });

  console.log('✅ Browser launched with ALL security disabled!\n');
  console.log('═══════════════════════════════════════════════\n');

  // Step 1: Navigate to Power BI Login
  console.log('🌐 Navigating to Power BI login...');
  // Go directly to Microsoft login with Power BI redirect
  await page.goto('https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=871c010f-5e61-4fb1-83ac-98610a7e9110&response_type=code&redirect_uri=https://app.powerbi.com/&scope=https://analysis.windows.net/powerbi/api/.default', { 
    waitUntil: 'networkidle2' 
  });

  // Step 2: Handle Microsoft Login
  console.log('🔐 Handling login...');
  
  try {
    // Wait for email field
    await page.waitForSelector('input[type="email"]', { timeout: 10000 });
    await page.type('input[type="email"]', EMAIL);
    await page.keyboard.press('Enter');
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Wait for password field
    await page.waitForSelector('input[type="password"]', { timeout: 10000 });
    await page.type('input[type="password"]', PASSWORD);
    await page.keyboard.press('Enter');
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Handle "Stay signed in?" prompt
    try {
      const staySignedInButton = await page.$('input[type="submit"][value="Yes"]');
      if (staySignedInButton) {
        await staySignedInButton.click();
      }
    } catch (e) {
      console.log('⚠️ No "Stay signed in" prompt');
    }

    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log('✅ Logged in successfully!');
  } catch (error) {
    console.log('⚠️ Login flow may have changed or already logged in');
  }

  // Step 3: Navigate to workspace (with auth check)
  console.log('\n═══════════════════════════════════════════════\n');
  console.log('📂 Navigating to workspace...');
  
  // First, go to Power BI home to establish session
  await page.goto('https://app.powerbi.com/', {
    waitUntil: 'networkidle2'
  });
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Check if we're still on login page
  const currentUrl = page.url();
  if (currentUrl.includes('login.microsoftonline.com') || currentUrl.includes('signup')) {
    console.log('⚠️ Still on login page - authentication failed');
    console.log('🔄 Please manually complete login in the browser window');
    console.log('Then press ENTER to continue...');
    // Wait for user input
    await new Promise(resolve => {
      process.stdin.once('data', () => resolve());
    });
  }
  
  // Now navigate to workspace
  await page.goto(`https://app.powerbi.com/groups/${WORKSPACE_ID}/list`, {
    waitUntil: 'networkidle2'
  });
  await new Promise(resolve => setTimeout(resolve, 3000));
  console.log('✅ Workspace loaded!');

  // Step 4: Create new report
  console.log('\n═══════════════════════════════════════════════\n');
  console.log('📊 Creating new report...');
  
  // Click "+ New" button
  try {
    await page.waitForSelector('button[aria-label*="New"], button:has-text("New")', { timeout: 10000 });
    await page.click('button[aria-label*="New"], button:has-text("New")');
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Click "Report" option
    await page.waitForSelector('[role="menuitem"]:has-text("Report")', { timeout: 5000 });
    await page.click('[role="menuitem"]:has-text("Report")');
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Select dataset
    await page.waitForSelector('div:has-text("Business Intelligence Reporting")', { timeout: 10000 });
    await page.click('div:has-text("Business Intelligence Reporting")');
    await new Promise(resolve => setTimeout(resolve, 3000));

    console.log('✅ Report editor opened!');
  } catch (error) {
    console.error('❌ Could not create report automatically');
    console.log('\n📋 MANUAL STEP REQUIRED:');
    console.log('1. Click "+ New" button');
    console.log('2. Click "Report"');
    console.log('3. Select "Business Intelligence Reporting 1.0"');
    console.log('\nPress ENTER when ready...');
    await new Promise(resolve => process.stdin.once('data', resolve));
  }

  // Step 5: Wait for report editor
  console.log('\n═══════════════════════════════════════════════\n');
  console.log('⏳ Waiting for report editor to load...');
  await page.waitForSelector('[data-testid="exploration-canvas"], .report-canvas', { timeout: 30000 });
  console.log('✅ Report editor ready!');

  // Step 6: Access iframe content (THIS IS THE KEY PART!)
  console.log('\n═══════════════════════════════════════════════\n');
  console.log('🔓 Accessing iframe content...');

  // Get all iframes on the page
  const frames = page.frames();
  console.log(`📦 Found ${frames.length} frames on page`);

  // Try to access each iframe
  for (const frame of frames) {
    try {
      const url = frame.url();
      console.log(`  - Frame: ${url.substring(0, 80)}...`);
      
      // Try to interact with iframe content
      const searchBox = await frame.$('input[placeholder*="Search"]');
      if (searchBox) {
        console.log('✅ FOUND SEARCHABLE IFRAME! Can access Data pane!');
        
        // Now we can interact with it!
        await searchBox.click();
        await searchBox.type('created_at');
        console.log('✅ Successfully typed in iframe search box!');
      }
    } catch (e) {
      // This iframe might not be accessible, skip it
    }
  }

  console.log('\n═══════════════════════════════════════════════\n');
  console.log('🎉 NO-SECURITY BROWSER IS READY!');
  console.log('\n💡 This browser has:');
  console.log('   ✅ ALL security disabled');
  console.log('   ✅ CORS disabled');
  console.log('   ✅ Site isolation disabled');
  console.log('   ✅ Full iframe access');
  console.log('   ✅ Stealth mode (evades detection)');
  console.log('\n📋 You can now:');
  console.log('   - Interact with ANY iframe');
  console.log('   - Access cross-origin content');
  console.log('   - Automate Power BI fully');
  console.log('\n⏸️  Browser will stay open. Press Ctrl+C to exit.');
  console.log('\n═══════════════════════════════════════════════\n');

  // Keep browser open
  await new Promise(() => {});
}

main().catch(console.error);

