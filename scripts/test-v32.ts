import { getFabricClient, getUserToken } from '../src/lib/fabric-xmla-client.js';
import express from 'express';
import { exec } from 'child_process';

const PORT = 3555;

(async () => {
    console.log('🧪 Testing v32 (Hardcoded Models Approach)\n');
    
    // 1. Authenticate
    console.log('🔐 Authenticating...');
    let token: string;
    try {
        token = await getUserToken();
        console.log('✅ Auth Complete.\n');
    } catch (e: any) {
        console.error('❌ Auth Failed:', e.message);
        return;
    }

    // 2. Get Workspace
    console.log('📁 Finding Workspace...');
    const client = getFabricClient();
    const workspaces = await client.executeRestApi('groups');
    const targetName = process.env.FABRIC_WORKSPACE_NAME || 'BZ Report Customer Embed Workspace';
    const workspace = workspaces.value.find((w: any) => w.name === targetName);
    
    if (!workspace) {
        console.error(`❌ Workspace "${targetName}" not found.`);
        return;
    }
    console.log(`✅ Workspace: ${workspace.name} (${workspace.id})\n`);

    // 3. Get Dataset
    console.log('🗂️ Finding Dataset...');
    const datasets = await client.executeRestApi(`groups/${workspace.id}/datasets`);
    const dataset = datasets.value.find((d: any) => d.name === 'Business Intelligence Reporting 1.0');
    
    if (!dataset) {
        console.error('❌ Dataset "Business Intelligence Reporting 1.0" not found.');
        return;
    }
    console.log(`✅ Dataset: ${dataset.name} (${dataset.id})\n`);

    const datasetId = dataset.id;

    // 4. Start Server
    console.log(`🚀 Starting local server on port ${PORT}...`);
    const app = express();
    app.use(express.static('.'));
    const server = app.listen(PORT, () => {
        console.log(`✅ Server running at http://localhost:${PORT}\n`);
    });

    // 5. Launch Browser with v32
    console.log('🌐 Launching v32 (Hardcoded Models)...\n');
    const url = `http://localhost:${PORT}/tools/report-v32-hardcoded-models.html?token=${encodeURIComponent(token)}&datasetId=${datasetId}&workspaceId=${workspace.id}&tokenType=0`;
    
    console.log('🔗 URL:', url.substring(0, 100) + '...\n');
    console.log('📊 Opening browser...\n');
    
    exec(`start "${url}"`, (err) => {
        if (err) console.error('Browser launch error:', err);
    });

    console.log('✅ Browser should be opening!\n');
    console.log('📝 Check the browser console for [v32] logs.\n');
    console.log('Press Ctrl+C to stop the server.');
})();

