/**
 * Copilot Input Automation Script
 * Uses CDP to inject text into the Copilot iframe
 */

const puppeteer = require('puppeteer');

async function automateCopilotInput() {
    // Connect to the existing Chrome instance (Cursor's browser)
    const browser = await puppeteer.connect({
        browserURL: 'http://localhost:9222',
        defaultViewport: null
    });

    const pages = await browser.pages();
    const page = pages.find(p => p.url().includes('powerbi.com'));

    if (!page) {
        console.error('❌ Power BI page not found');
        return;
    }

    console.log('✅ Connected to Power BI page');

    // List of prompts to send
    const prompts = [
        'Create a card visual showing total revenue using SUM of total_amount from the bookingitems table. Format as currency with $ symbol and title it "Total Revenue YTD". Position it in the top left corner.',
        'Create a card showing count of distinct booking_id from bookingitems table. Title it "Total Bookings". Format with comma separators. Place next to Total Revenue.',
        'Create a card showing average booking value using AVERAGE of total_amount from bookingitems. Format as currency. Title it "Avg Booking Value". Place next to Total Bookings.',
        'Create a line chart showing revenue over time. X-axis is created_at from bookingitems, Y-axis is SUM of total_amount. Title "Revenue Trend". Make it wide below the cards.'
    ];

    for (let i = 0; i < prompts.length; i++) {
        console.log(`\n📝 Sending prompt ${i + 1}/${prompts.length}...`);
        
        try {
            // Wait for iframe to be available
            await page.waitForTimeout(2000);

            // Find and interact with Copilot iframe
            const frames = page.frames();
            console.log(`   Found ${frames.length} frames`);

            // Try to find Copilot iframe
            const copilotFrame = frames.find(f => 
                f.url().includes('copilot') || 
                f.url().includes('chat') ||
                f.name().includes('copilot')
            );

            if (copilotFrame) {
                console.log('   ✅ Found Copilot iframe');
                
                // Type into the input field
                await copilotFrame.type('textarea, input[type="text"]', prompts[i], { delay: 50 });
                await copilotFrame.keyboard.press('Enter');
                
                console.log('   ✅ Prompt sent!');
                
                // Wait for Copilot to process
                console.log('   ⏳ Waiting for Copilot to create visual...');
                await page.waitForTimeout(15000); // 15 seconds
                
            } else {
                console.log('   ⚠️  Copilot iframe not found, trying alternative method');
                
                // Alternative: Use evaluate to run code in page context
                await page.evaluate((promptText) => {
                    // Find all iframes
                    const iframes = document.querySelectorAll('iframe');
                    for (const iframe of iframes) {
                        try {
                            const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                            const input = iframeDoc.querySelector('textarea, input[type="text"]');
                            if (input) {
                                input.value = promptText;
                                input.dispatchEvent(new Event('input', { bubbles: true }));
                                
                                // Try to find and click send button
                                const sendButton = iframeDoc.querySelector('button[type="submit"], button[aria-label*="Send"]');
                                if (sendButton) {
                                    sendButton.click();
                                    return true;
                                }
                            }
                        } catch (e) {
                            // Cross-origin iframe, skip
                        }
                    }
                    return false;
                }, prompts[i]);
                
                await page.waitForTimeout(15000);
            }
            
        } catch (error) {
            console.error(`   ❌ Error: ${error.message}`);
        }
    }

    console.log('\n🎉 All prompts sent!');
    await browser.disconnect();
}

// Run the automation
automateCopilotInput().catch(console.error);

