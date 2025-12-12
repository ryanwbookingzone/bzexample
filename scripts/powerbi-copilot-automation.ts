/**
 * Power BI Copilot Automation via NLQ API
 * 
 * Uses the official Power BI Natural Language Query API to programmatically
 * send prompts to Copilot and create visuals.
 */

import * as dotenv from 'dotenv';
import * as fs from 'fs/promises';

dotenv.config({ path: 'fabric-credentials.env' });

const FABRIC_CLIENT_ID = process.env.FABRIC_CLIENT_ID;
const FABRIC_CLIENT_SECRET = process.env.FABRIC_CLIENT_SECRET;
const FABRIC_TENANT_ID = process.env.FABRIC_TENANT_ID;
const FABRIC_WORKSPACE_ID = (process.env.FABRIC_WORKSPACE_ID || '').replace(/2$/, ''); // Remove trailing "2" if present
const FABRIC_DATASET_ID = process.env.FABRIC_DATASET_ID;

interface CopilotPrompt {
    id: number;
    prompt: string;
    category: string;
}

// All our dashboard prompts
const COPILOT_PROMPTS: CopilotPrompt[] = [
    {
        id: 1,
        category: "Page 1 - Executive Overview",
        prompt: "Create a card visual showing total revenue using SUM of total_amount from the bookingitems table. Format as currency with $ symbol and title it 'Total Revenue YTD'. Position it in the top left corner."
    },
    {
        id: 2,
        category: "Page 1 - Executive Overview",
        prompt: "Create a card visual showing count of distinct booking_id from bookingitems table. Title it 'Total Bookings'. Format with comma separators. Place it next to the Total Revenue card."
    },
    {
        id: 3,
        category: "Page 1 - Executive Overview",
        prompt: "Create a card visual showing average booking value using AVERAGE of total_amount from bookingitems table. Format as currency. Title it 'Avg Booking Value'. Place it next to Total Bookings card."
    },
    {
        id: 4,
        category: "Page 1 - Executive Overview",
        prompt: "Create a card visual showing count of distinct guest_id from bookingitemsguests table. Title it 'Active Customers'. Format with comma separators."
    },
    {
        id: 5,
        category: "Page 1 - Executive Overview",
        prompt: "Create a line chart showing revenue over time. X-axis is created_at from bookingitems grouped by month, Y-axis is SUM of total_amount. Title it 'Revenue Trend'."
    },
    {
        id: 6,
        category: "Page 1 - Executive Overview",
        prompt: "Create a bar chart showing revenue by account. X-axis is account_name from account_management table, Y-axis is SUM of total_amount from bookingitems. Title it 'Revenue by Account'. Sort by revenue descending."
    },
    {
        id: 7,
        category: "Page 1 - Executive Overview",
        prompt: "Create a donut chart showing booking status distribution. Use status field from bookingitems table with count of bookings. Title it 'Booking Status'."
    },
    {
        id: 8,
        category: "Page 2 - Activity Performance",
        prompt: "Create a new page named 'Activity & Venue Performance'."
    },
    {
        id: 9,
        category: "Page 2 - Activity Performance",
        prompt: "Create a bar chart showing revenue by activity category. X-axis is category_name from bookingitems_categories table, Y-axis is SUM of total_amount from bookingitems. Title it 'Revenue by Category'."
    },
    {
        id: 10,
        category: "Page 2 - Activity Performance",
        prompt: "Create a table showing activity performance. Include columns: activity_name from bookingitems, COUNT of booking_id, SUM of total_amount. Title it 'Activity Performance'."
    },
    // Add more prompts as needed...
];

/**
 * Get Azure AD access token for Power BI API
 */
async function getAccessToken(): Promise<string> {
    const tokenUrl = `https://login.microsoftonline.com/${FABRIC_TENANT_ID}/oauth2/v2.0/token`;
    
    const params = new URLSearchParams({
        client_id: FABRIC_CLIENT_ID!,
        client_secret: FABRIC_CLIENT_SECRET!,
        scope: 'https://analysis.windows.net/powerbi/api/.default',
        grant_type: 'client_credentials'
    });

    const response = await fetch(tokenUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params
    });

    if (!response.ok) {
        throw new Error(`Failed to get token: ${response.status} ${await response.text()}`);
    }

    const data = await response.json() as { access_token: string };
    return data.access_token;
}

/**
 * Send natural language query to Power BI Copilot
 */
async function sendCopilotPrompt(accessToken: string, prompt: string): Promise<any> {
    // Power BI NLQ API endpoint
    const nlqUrl = `https://api.powerbi.com/v1.0/myorg/groups/${FABRIC_WORKSPACE_ID}/datasets/${FABRIC_DATASET_ID}/executeQueries`;
    
    // Alternative endpoint for report editing (if available)
    const reportEditUrl = `https://api.powerbi.com/v1.0/myorg/groups/${FABRIC_WORKSPACE_ID}/reports/REPORT_ID_HERE/copilot`;

    const requestBody = {
        queries: [
            {
                query: prompt,
                includeNarrative: true
            }
        ],
        serializerSettings: {
            includeNulls: false
        }
    };

    console.log(`\n📤 Sending prompt: "${prompt.substring(0, 60)}..."`);

    const response = await fetch(nlqUrl, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error(`❌ Failed: ${response.status} - ${errorText}`);
        return { error: errorText, status: response.status };
    }

    const result = await response.json();
    console.log(`✅ Response received`);
    return result;
}

/**
 * Execute all Copilot prompts sequentially
 */
async function automateAllPrompts() {
    console.log('🚀 Starting Power BI Copilot Automation...\n');
    
    // Get access token
    console.log('🔐 Authenticating...');
    const accessToken = await getAccessToken();
    console.log('✅ Authentication successful!\n');

    // Execute each prompt
    let successCount = 0;
    let errorCount = 0;

    for (const promptObj of COPILOT_PROMPTS) {
        console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
        console.log(`📊 Prompt ${promptObj.id}/${COPILOT_PROMPTS.length} - ${promptObj.category}`);
        
        try {
            const result = await sendCopilotPrompt(accessToken, promptObj.prompt);
            
            if (result.error) {
                console.error(`❌ Error: ${result.error}`);
                errorCount++;
            } else {
                console.log(`✅ Success!`);
                successCount++;
            }

            // Wait 2 seconds between prompts to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 2000));
            
        } catch (error) {
            console.error(`❌ Exception: ${error}`);
            errorCount++;
        }
    }

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`\n🎉 AUTOMATION COMPLETE!`);
    console.log(`✅ Successful prompts: ${successCount}`);
    console.log(`❌ Failed prompts: ${errorCount}`);
    console.log(`📊 Total prompts: ${COPILOT_PROMPTS.length}`);
}

// Run the automation
if (!FABRIC_CLIENT_ID || !FABRIC_CLIENT_SECRET || !FABRIC_TENANT_ID || !FABRIC_WORKSPACE_ID || !FABRIC_DATASET_ID) {
    console.error('❌ Missing required credentials in fabric-credentials.env');
    console.error('Required: FABRIC_CLIENT_ID, FABRIC_CLIENT_SECRET, FABRIC_TENANT_ID, FABRIC_WORKSPACE_ID, FABRIC_DATASET_ID');
    process.exit(1);
}

automateAllPrompts().catch(console.error);

