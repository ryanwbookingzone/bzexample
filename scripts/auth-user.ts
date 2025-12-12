import * as msal from '@azure/msal-node';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

// Load environment variables manually if needed, or rely on process.env
dotenv.config({ path: path.join(process.cwd(), '.env.local') });

export async function getUserToken(onCode?: (uri: string, code: string) => void): Promise<string> {
    console.log('🔐 Starting User Authentication (Device Code Flow)...');
    
    const clientId = process.env.FABRIC_CLIENT_ID;
    const tenantId = process.env.FABRIC_TENANT_ID;

    if (!clientId || !tenantId) {
        throw new Error('Missing FABRIC_CLIENT_ID or FABRIC_TENANT_ID');
    }

    // Use the provided ID first
    // Note: User must enable "Allow public client flows" in Azure Portal -> Authentication
    const config: msal.Configuration = {
        auth: {
            clientId: clientId,
            authority: `https://login.microsoftonline.com/${tenantId}`
        }
    };

    const pca = new msal.PublicClientApplication(config);

    const scopes = [
        'https://analysis.windows.net/powerbi/api/Report.ReadWrite.All',
        'https://analysis.windows.net/powerbi/api/Dataset.Read.All',
        'https://analysis.windows.net/powerbi/api/Workspace.Read.All'
    ];

    try {
        const response = await pca.acquireTokenByDeviceCode({
            deviceCodeCallback: (response) => {
                if (onCode) {
                    onCode(response.verificationUri, response.userCode);
                }
                console.log('\n⚠️  AUTHENTICATION REQUIRED ⚠️');
                console.log('---------------------------------------------------------');
                console.log(`🔗 Open: ${response.verificationUri}`);
                console.log(`🔑 Code: ${response.userCode}`);
                console.log('---------------------------------------------------------');
                console.log('Waiting for you to sign in...');
            },
            scopes: scopes
        });

        if (!response) throw new Error('Authentication failed');
        
        console.log('✅ Authentication Successful!');
        return response.accessToken;

    } catch (error: any) {
        // If it fails due to "Public Client" disabled, fallback explanation
        if (error.message.includes('public client')) {
            console.error('\n❌ Authentication Failed: Your App Registration does not allow Public Client flows.');
            console.error('👉 Go to Azure Portal -> App Registration -> Authentication -> Advanced Settings -> "Allow public client flows" = YES');
        }
        throw error;
    }
}

// If run directly
if (require.main === module) {
    getUserToken().then(t => console.log('Token acquired length:', t.length));
}
