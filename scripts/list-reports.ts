import * as msal from '@azure/msal-node';

const clientId = process.env.FABRIC_CLIENT_ID!;
const tenantId = process.env.FABRIC_TENANT_ID!;
const clientSecret = process.env.FABRIC_CLIENT_SECRET!;
const workspaceId = process.env.FABRIC_WORKSPACE_ID!;

const msalConfig = {
    auth: {
        clientId,
        authority: `https://login.microsoftonline.com/${tenantId}`,
        clientSecret,
    }
};

const cca = new msal.ConfidentialClientApplication(msalConfig);

async function getToken() {
    const tokenRequest = {
        scopes: ['https://analysis.windows.net/powerbi/api/.default'],
    };
    
    const response = await cca.acquireTokenByClientCredential(tokenRequest);
    return response!.accessToken;
}

async function listReports() {
    try {
        console.log('🔐 Getting access token...');
        const token = await getToken();
        
        console.log(`\n📊 Fetching reports from workspace: ${workspaceId}\n`);
        
        const response = await fetch(
            `https://api.powerbi.com/v1.0/myorg/groups/${workspaceId}/reports`,
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${await response.text()}`);
        }
        
        const data: any = await response.json();
        
        if (data.value && data.value.length > 0) {
            console.log(`✅ Found ${data.value.length} report(s):\n`);
            
            data.value.forEach((report: any, index: number) => {
                console.log(`${index + 1}. Name: ${report.name}`);
                console.log(`   ID: ${report.id}`);
                console.log(`   Dataset ID: ${report.datasetId}`);
                console.log(`   Web URL: ${report.webUrl}`);
                console.log('');
            });
            
            console.log('\n💡 Copy one of the Report IDs above and paste it into the v44 template field!');
        } else {
            console.log('❌ No reports found in this workspace.');
            console.log('\n💡 To create a template report:');
            console.log('   1. Open Power BI Desktop');
            console.log('   2. Connect to your dataset');
            console.log('   3. Create a simple report (even just one visual)');
            console.log('   4. Publish to your workspace');
            console.log('   5. Then run this script again to get the Report ID');
        }
        
    } catch (error: any) {
        console.error('❌ Error:', error.message);
    }
}

listReports();

