import { getFabricClient, FABRIC_DATASETS } from '../src/lib/fabric-xmla-client';
import * as fs from 'fs';
import * as path from 'path';
import FormData from 'form-data';

async function uploadTemplateCorrectly() {
    console.log('🚀 Uploading Template with Proper Multipart Protocol...');
    
    const templatePath = path.join(process.cwd(), 'templates', 'base.pbix');
    const client = getFabricClient();
    
    // Resolve Workspace
    const groups = await client.executeRestApi('groups');
    const workspace = groups.value.find((g: any) => g.name === (process.env.FABRIC_WORKSPACE_NAME || 'BZ Report Customer Embed Workspace'));
    
    if (!workspace) { console.error('❌ Workspace not found.'); return; }

    try {
        console.log(`📤 Uploading ${templatePath}...`);
        
        const token = await client['getAccessToken']();
        const url = `https://api.powerbi.com/v1.0/myorg/groups/${workspace.id}/imports?datasetDisplayName=C-Suite_Dashboard_Base&nameConflict=Abort`;
        
        const form = new FormData();
        form.append('file', fs.createReadStream(templatePath), {
            filename: 'base.pbix',
            contentType: 'application/octet-stream'
        });

        // We need to submit the form
        // fetch can take the form directly if we use node-fetch compatible way, 
        // or we use the form's headers.
        
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                ...form.getHeaders() // Critical: Adds the Boundary
            },
            body: form as any // Cast to any because native fetch vs node-fetch types
        });

        const text = await response.text();
        console.log(`\n🔍 Upload Status: ${response.status} ${response.statusText}`);
        console.log(`   Response: ${text}`);

        if (response.ok) {
            const json = JSON.parse(text);
            console.log(`\n✅ SUCCESS! Report Created Programmatically.`);
            console.log(`   Web URL: ${json.webUrl}`);
        } else {
            console.log('\n❌ Upload Failed.');
        }

    } catch (error: any) {
        console.error('❌ Error:', error.message);
    }
}

uploadTemplateCorrectly();