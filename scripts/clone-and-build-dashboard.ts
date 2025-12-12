import { ConfidentialClientApplication } from '@azure/msal-node';

const config = {
    auth: {
        clientId: '6c7b5ec4-b07b-4609-b7e9-d4d31b5d4490',
        authority: 'https://login.microsoftonline.com/3ffc9433-83c4-400d-8f9a-5a6d5f65a087',
        clientSecret: '4lg8Q~51kvXJwHDtOGEcrPC_etZZEYq7DuBTCda~'
    }
};

const workspaceId = '834b78ae-a250-4039-bf93-00129cee9782';
const datasetId = 'a2bc7733-838a-42a5-982d-817a994b3038';
const templateReportId = 'ee1aff72-2236-4674-9fc2-01dc013cf0a6'; // Ventura_Aerospace

async function getAccessToken() {
    const cca = new ConfidentialClientApplication(config);
    const tokenResponse = await cca.acquireTokenByClientCredential({
        scopes: ['https://analysis.windows.net/powerbi/api/.default']
    });
    return tokenResponse?.accessToken;
}

async function cloneAndBuildDashboard() {
    console.log('🚀 Creating Dashboard by Cloning Template...\n');
    
    try {
        // Get token
        console.log('1️⃣ Getting access token...');
        const token = await getAccessToken();
        if (!token) {
            throw new Error('Failed to get access token');
        }
        console.log('✅ Token acquired\n');
        
        // Clone the report
        console.log('2️⃣ Cloning template report...');
        const cloneName = `AI Dashboard ${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}`;
        
        const cloneUrl = `https://api.powerbi.com/v1.0/myorg/groups/${workspaceId}/reports/${templateReportId}/Clone`;
        
        const cloneBody = {
            name: cloneName,
            targetWorkspaceId: workspaceId,
            targetModelId: datasetId
        };
        
        console.log(`Cloning "${templateReportId}" to "${cloneName}"...`);
        
        const response = await fetch(cloneUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(cloneBody)
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to clone report: ${response.status} - ${errorText}`);
        }
        
        const clonedReport = await response.json();
        console.log('✅ Report cloned successfully!\n');
        console.log('📊 New Report Details:');
        console.log(`   Name: ${clonedReport.name}`);
        console.log(`   ID: ${clonedReport.id}`);
        console.log(`   Web URL: ${clonedReport.webUrl}`);
        console.log(`   Edit URL: ${clonedReport.embedUrl}`);
        console.log('\n🎉 Your dashboard is ready!');
        console.log('💡 Next step: Open the Edit URL in Power BI to add your custom visuals\n');
        
        // Save the report ID for later use
        console.log('📝 Save this Report ID for future reference:');
        console.log(`   ${clonedReport.id}\n`);
        
        return clonedReport;
        
    } catch (error: any) {
        console.error('❌ Error:', error.message);
        if (error.message.includes('404')) {
            console.log('\n💡 Tip: Make sure the template report ID is correct.');
            console.log('   Run "npx tsx scripts/list-reports.ts" to see available reports.\n');
        }
        throw error;
    }
}

// Run it
cloneAndBuildDashboard();

