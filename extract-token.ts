import { ConfidentialClientApplication } from '@azure/msal-node';
import { promises as fs } from 'fs';

const msalConfig = {
    auth: {
        clientId: process.env.FABRIC_CLIENT_ID!,
        authority: `https://login.microsoftonline.com/${process.env.FABRIC_TENANT_ID}`,
        clientSecret: process.env.FABRIC_CLIENT_SECRET
    }
};

const cca = new ConfidentialClientApplication(msalConfig);

async function getToken() {
    console.log('🔑 Getting fresh Power BI access token...\n');
    
    const deviceCodeRequest = {
        deviceCodeCallback: (response: any) => {
            console.log('⚠️  PLEASE AUTHENTICATE:');
            console.log(`🔗 Open: ${response.verificationUri}`);
            console.log(`🔑 Code: ${response.userCode}\n`);
        },
        scopes: ['https://analysis.windows.net/powerbi/api/.default']
    };

    try {
        const response = await cca.acquireTokenByDeviceCode(deviceCodeRequest);
        const token = response!.accessToken;
        
        console.log('✅ Token acquired successfully!\n');
        console.log('================================');
        console.log('YOUR ACCESS TOKEN:');
        console.log('================================\n');
        console.log(token);
        console.log('\n================================');
        console.log(`Token expires: ${response!.expiresOn}`);
        console.log('================================\n');
        
        // Save to file
        await fs.writeFile('TOKEN.txt', token, 'utf-8');
        console.log('✅ Token saved to TOKEN.txt\n');
        console.log('📋 Next steps:');
        console.log('1. Copy the token above');
        console.log('2. Open AI-Report-Builder.html from your Desktop');
        console.log('3. Replace "YOUR_ACCESS_TOKEN_HERE" with this token');
        console.log('4. Save and open in browser!\n');
        
    } catch (error: any) {
        console.error('❌ Error:', error.message);
    }
}

getToken();

