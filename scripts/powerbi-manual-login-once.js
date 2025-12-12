/**
 * MANUAL LOGIN HELPER
 * Run this ONCE to log in manually - cookies saved forever!
 */

const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

async function manualLoginHelper() {
  console.log('🚀 LAUNCHING BROWSER FOR MANUAL LOGIN...\n');
  console.log('═══════════════════════════════════════════════\n');
  console.log('📋 INSTRUCTIONS:');
  console.log('1. Browser will open to Power BI login page');
  console.log('2. Manually log in with your credentials');
  console.log('3. Once you see your Power BI workspace, press ENTER in terminal');
  console.log('4. Cookies will be saved - you only need to do this ONCE!\n');
  console.log('═══════════════════════════════════════════════\n');

  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    userDataDir: './powerbi-chrome-profile', // ← PERSISTENT COOKIES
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
  
  // Navigate to Power BI
  console.log('🌐 Opening Power BI login page...\n');
  await page.goto('https://app.powerbi.com/', {
    waitUntil: 'networkidle2'
  });

  console.log('⏸️  PAUSED - Waiting for you to log in manually...');
  console.log('👉 Press ENTER when you\'re logged in and see your workspace\n');

  // Wait for user to press Enter
  await new Promise(resolve => {
    process.stdin.once('data', () => resolve());
  });

  console.log('\n✅ Cookies saved! You can now run the automation script.');
  console.log('🚀 Next: Run `node scripts/powerbi-automation-with-saved-cookies.js`\n');

  await browser.close();
}

manualLoginHelper().catch(console.error);

