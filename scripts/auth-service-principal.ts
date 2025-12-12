
import { ConfidentialClientApplication } from '@azure/msal-node';

export async function getAppToken(): Promise<string> {
    const tenantId = process.env.FABRIC_TENANT_ID;
    const clientId = process.env.FABRIC_CLIENT_ID;
    const clientSecret = process.env.FABRIC_CLIENT_SECRET;

    if (!tenantId || !clientId || !clientSecret) {
        throw new Error('Missing Service Principal credentials (FABRIC_TENANT_ID, FABRIC_CLIENT_ID, FABRIC_CLIENT_SECRET)');
    }

    const msalConfig = {
        auth: {
            clientId: clientId,
            authority: `https://login.microsoftonline.com/${tenantId}`,
            clientSecret: clientSecret,
        }
    };

    const cca = new ConfidentialClientApplication(msalConfig);
    const scope = 'https://analysis.windows.net/powerbi/api/.default';

    try {
        const result = await cca.acquireTokenByClientCredential({
            scopes: [scope],
        });

        if (result && result.accessToken) {
            console.log(`✅ Service Principal Token Acquired (Expires: ${result.expiresOn})`);
            return result.accessToken;
        } else {
            throw new Error('No access token returned');
        }
    } catch (error: any) {
        console.error('❌ SP Auth Failed:', error.message);
        throw error;
    }
}

