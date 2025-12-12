import { getUserToken } from './auth-user';
import { getFabricClient, FABRIC_DATASETS } from '../src/lib/fabric-xmla-client';
import * as http from 'http';
import * as fs from 'fs';
import * as path from 'path';
import puppeteer from 'puppeteer';

async function runBot() {
    console.log('🤖 Starting AI Report Generator Bot (User Auth + Auto-Login)...');

    // 1. Launch Browser EARLY
    console.log('🌐 Launching Browser for Authentication...');
    const browser = await puppeteer.launch({
        headless: false,
        defaultViewport: null,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-web-security',
            '--disable-features=IsolateOrigins,site-per-process',
            '--disable-site-isolation-trials',
            '--disable-features=TrackingProtection3pcd',
            '--allow-running-insecure-content',
            '--start-maximized'
        ]
    });

    const page = await browser.newPage();
    
    // Forward Console Logs
    page.on('console', msg => {
        const text = msg.text();
        if (text.includes('[UI LOG]')) console.log(text);
    });

    // 2. Get User Token with Automation
    let token: string;
    try {
        token = await getUserToken(async (uri, code) => {
            console.log(`🤖 Automating Login... Code: ${code}`);
            try {
                await page.goto(uri);
                // Wait for input
                const inputSelector = 'input[name="otc"]'; // Microsoft Device Code input
                await page.waitForSelector(inputSelector, { timeout: 15000 });
                await page.type(inputSelector, code);
                await page.keyboard.press('Enter');
                console.log('✅ Code entered. Please sign in if prompted.');
            } catch (e: any) {
                console.error('⚠️ Auto-login failed (enter code manually):', e.message);
            }
        });
    } catch (e: any) {
        console.error('❌ Auth Failed:', e.message);
        return;
    }

    // 3. Get Context
    console.log('🔍 Resolving Workspace...');
    const client = getFabricClient();
    const groups = await client.executeRestApi('groups');
    const workspace = groups.value.find((g: any) => g.name === (process.env.FABRIC_WORKSPACE_NAME || 'BZ Report Customer Embed Workspace'));
    
    if (!workspace) {
        console.error('❌ Workspace not found.');
        return;
    }
    const datasetId = FABRIC_DATASETS.BI_REPORTING.id;
    console.log(`✅ Target: ${workspace.name} / ${FABRIC_DATASETS.BI_REPORTING.name}`);

    // 4. Start Local Server
    const port = 8100; // v26 // Incremented
    const server = http.createServer((req, res) => {
        const urlObj = new URL(req.url!, `http://${req.headers.host}`);
        const pathname = urlObj.pathname;

        if (pathname === '/') {
            console.log(`📥 Redirecting to Token Display Page...`);
            res.writeHead(302, { 'Location': `/tools/show-token.html?token=${token}&datasetId=${datasetId}&workspaceId=${workspace.id}&tokenType=0` });
            res.end();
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

    server.listen(port, async () => {
        console.log(`\n🚀 Server running at http://localhost:${port}`);
        console.log('👉 Navigating browser to report generator...');
        await page.goto(`http://localhost:${port}`);
    });
}

runBot();
