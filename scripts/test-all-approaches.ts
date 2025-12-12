#!/usr/bin/env npx tsx
import * as http from 'http';
import * as fs from 'fs';
import * as path from 'path';
import puppeteer from 'puppeteer';
import { getUserToken } from './auth-user';
import { getFabricClient } from '../src/lib/fabric-xmla-client';

async function runBot() {
    console.log('🧪 MULTI-APPROACH TEST - Running 5 different solutions in parallel');
    console.log('==================================================================\n');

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

    // 2. Get Context
    console.log('🔍 Resolving Workspace...');
    const client = getFabricClient();
    const groups = await client.executeRestApi('groups');
    const workspace = groups.value.find((g: any) => g.name === process.env.FABRIC_WORKSPACE_NAME);
    
    if (!workspace) {
        console.error('❌ Workspace not found.');
        return;
    }
    console.log(`✅ Workspace: ${workspace.name} (${workspace.id})\n`);

    // 3. Get Dataset
    console.log('🗂️ Finding Dataset...');
    const datasets = await client.executeRestApi(`groups/${workspace.id}/datasets`);
    
    const dataset = datasets.value.find((d: any) => d.name === 'Business Intelligence Reporting 1.0');
    
    if (!dataset) {
        console.error('❌ Dataset "Business Intelligence Reporting 1.0" not found.');
        console.log('\n📊 Available Datasets:');
        datasets.value.forEach((d: any) => {
            console.log(`  - ${d.name} (${d.id})`);
        });
        return;
    }
    console.log(`✅ Dataset: ${dataset.name} (${dataset.id})\n`);

    const datasetId = dataset.id;

    // 4. Start Local Server
    const port = 8101; // New port for multi-test
    const server = http.createServer((req, res) => {
        const urlObj = new URL(req.url!, `http://${req.headers.host}`);
        const pathname = urlObj.pathname;

        if (pathname === '/') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
<!DOCTYPE html>
<html>
<head><title>Multi-Approach Test Launcher</title></head>
<body style="font-family: 'Segoe UI', sans-serif; padding: 20px;">
    <h1>🧪 Power BI Report Generation - 5 Parallel Approaches</h1>
    <p>Click each link to test a different approach:</p>
    <ul style="font-size: 16px; line-height: 2;">
        <li><a href="/tools/report-v27-direct-patch.html?token=${token}&datasetId=${datasetId}&workspaceId=${workspace.id}&tokenType=0" target="_blank">
            <strong>v27 - Direct Patch:</strong> Intercepts script loading to inject client
        </a></li>
        <li><a href="/tools/report-v28-cdn-only.html?token=${token}&datasetId=${datasetId}&workspaceId=${workspace.id}&tokenType=0" target="_blank">
            <strong>v28 - CDN Only:</strong> Uses CDN-hosted files (no local serving issues)
        </a></li>
        <li><a href="/tools/report-v29-rest-api.html?token=${token}&datasetId=${datasetId}&workspaceId=${workspace.id}&tokenType=0" target="_blank">
            <strong>v29 - REST API:</strong> Skips authoring library, uses REST API directly
        </a></li>
        <li><a href="/tools/report-v30-old-version.html?token=${token}&datasetId=${datasetId}&workspaceId=${workspace.id}&tokenType=0" target="_blank">
            <strong>v30 - Old Version:</strong> Uses older powerbi-client 2.15.1 (known compatible)
        </a></li>
        <li><a href="/tools/report-v31-iframe-sandbox.html?token=${token}&datasetId=${datasetId}&workspaceId=${workspace.id}&tokenType=0" target="_blank">
            <strong>v31 - Iframe Sandbox:</strong> Fresh iframe context to avoid pollution
        </a></li>
    </ul>
    <p><em>All links open in new tabs. Watch the logs in each tab.</em></p>
</body>
</html>
            `);
            return;
        }

        if (pathname.startsWith('/tools/')) {
            const safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
            const filePath = path.join(process.cwd(), safePath);
            fs.readFile(filePath, (err, content) => {
                if (err) {
                    res.writeHead(404);
                    res.end('Not Found');
                } else {
                    let contentType = 'text/plain';
                    if (filePath.endsWith('.html')) contentType = 'text/html';
                    if (filePath.endsWith('.js')) contentType = 'application/javascript';
                    res.writeHead(200, { 'Content-Type': contentType });
                    res.end(content);
                }
            });
            return;
        }
        res.writeHead(404);
        res.end('Not Found');
    });

    server.listen(port, () => {
        console.log(`✅ Server running at http://localhost:${port}`);
        console.log(`\n🚀 Opening test launcher...\n`);
    });

    // 5. Launch Browser
    const browser = await puppeteer.launch({
        headless: false,
        args: [
            '--disable-web-security',
            '--disable-site-isolation-trials',
            '--disable-features=IsolateOrigins,site-per-process',
            '--no-sandbox',
            '--disable-setuid-sandbox'
        ]
    });

    const page = await browser.newPage();
    
    // Log browser console
    page.on('console', (msg) => {
        const type = msg.type();
        const text = msg.text();
        if (type === 'error') console.error(`[BROWSER ERROR] ${text}`);
        else if (type === 'warning') console.warn(`[BROWSER WARN] ${text}`);
        else console.log(`[BROWSER] ${text}`);
    });

    await page.goto(`http://localhost:${port}/`);
    
    console.log('✅ Test launcher opened in browser');
    console.log('📊 Click each link to test different approaches');
    console.log('\n⏳ Press Ctrl+C to stop the server when done\n');
}

runBot().catch(console.error);

