#!/usr/bin/env tsx
/**
 * Analyze all reports connected to a specific dataset
 * Provides context for theme generation and report improvements
 */

import * as fs from 'fs';
import * as path from 'path';

interface PowerBIReport {
    id: string;
    name: string;
    datasetId: string;
    webUrl: string;
    embedUrl: string;
}

interface ReportPage {
    name: string;
    displayName: string;
    order: number;
}

interface Visual {
    name: string;
    title: string;
    type: string;
    position: { x: number; y: number; width: number; height: number };
}

async function getAccessToken(): Promise<string> {
    console.log('🔑 Getting Power BI access token...\n');
    
    const clientId = process.env.FABRIC_CLIENT_ID || '6c7b5ec4-b07b-4609-b7e9-d4d31b5d4490';
    const clientSecret = process.env.FABRIC_CLIENT_SECRET || '4lg8Q~51kvXJwHDtOGEcrPC_etZZEYq7DuBTCda~';
    const tenantId = process.env.FABRIC_TENANT_ID || '3ffc9433-83c4-400d-8f9a-5a6d5f65a087';

    const tokenUrl = `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`;
    const params = new URLSearchParams({
        client_id: clientId,
        scope: 'https://analysis.windows.net/powerbi/api/.default',
        client_secret: clientSecret,
        grant_type: 'client_credentials'
    });

    const response = await fetch(tokenUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params
    });

    if (!response.ok) {
        throw new Error(`Failed to get token: ${response.statusText}`);
    }

    const data = await response.json() as { access_token: string };
    console.log('✅ Access token obtained\n');
    return data.access_token;
}

async function findWorkspace(token: string, workspaceName: string) {
    console.log(`🔍 Finding workspace: ${workspaceName}...\n`);
    
    const response = await fetch('https://api.powerbi.com/v1.0/myorg/groups', {
        headers: { 'Authorization': `Bearer ${token}` }
    });

    const data = await response.json() as { value: any[] };
    const workspace = data.value.find(w => w.name === workspaceName);
    
    if (!workspace) {
        throw new Error(`Workspace '${workspaceName}' not found`);
    }

    console.log(`✅ Found workspace: ${workspace.name} (${workspace.id})\n`);
    return workspace;
}

async function getDatasets(token: string, workspaceId: string) {
    console.log('📊 Fetching datasets...\n');
    
    const response = await fetch(
        `https://api.powerbi.com/v1.0/myorg/groups/${workspaceId}/datasets`,
        { headers: { 'Authorization': `Bearer ${token}` } }
    );

    const data = await response.json() as { value: any[] };
    console.log(`✅ Found ${data.value.length} datasets:\n`);
    
    data.value.forEach((ds, i) => {
        console.log(`   ${i + 1}. ${ds.name} (${ds.id})`);
    });
    console.log('');
    
    return data.value;
}

async function getReportsForDataset(token: string, workspaceId: string, datasetId: string) {
    console.log('📄 Fetching reports for dataset...\n');
    
    const response = await fetch(
        `https://api.powerbi.com/v1.0/myorg/groups/${workspaceId}/reports`,
        { headers: { 'Authorization': `Bearer ${token}` } }
    );

    const data = await response.json() as { value: PowerBIReport[] };
    const reports = data.value.filter(r => r.datasetId === datasetId);
    
    console.log(`✅ Found ${reports.length} reports connected to this dataset:\n`);
    reports.forEach((r, i) => {
        console.log(`   ${i + 1}. ${r.name} (${r.id})`);
    });
    console.log('');
    
    return reports;
}

async function analyzeReport(token: string, workspaceId: string, report: PowerBIReport) {
    console.log(`\n${'='.repeat(80)}`);
    console.log(`📊 ANALYZING REPORT: ${report.name}`);
    console.log(`${'='.repeat(80)}\n`);

    try {
        // Get report pages
        const pagesResponse = await fetch(
            `https://api.powerbi.com/v1.0/myorg/groups/${workspaceId}/reports/${report.id}/pages`,
            { headers: { 'Authorization': `Bearer ${token}` } }
        );

        if (!pagesResponse.ok) {
            console.log(`⚠️  Could not fetch pages (${pagesResponse.status}): ${pagesResponse.statusText}`);
            return {
                reportId: report.id,
                reportName: report.name,
                error: 'Could not fetch pages',
                pages: [],
                totalVisuals: 0
            };
        }

        const pagesData = await pagesResponse.json() as { value: ReportPage[] };
        console.log(`📄 Pages: ${pagesData.value.length}`);
        
        const analysis = {
            reportId: report.id,
            reportName: report.name,
            pages: [] as any[],
            totalVisuals: 0,
            visualTypes: {} as Record<string, number>,
            layoutPatterns: [] as string[]
        };

        for (const page of pagesData.value) {
            console.log(`\n   Page: "${page.displayName || page.name}"`);
            
            try {
                // Try to get visuals for this page
                const visualsResponse = await fetch(
                    `https://api.powerbi.com/v1.0/myorg/groups/${workspaceId}/reports/${report.id}/pages/${page.name}/visuals`,
                    { headers: { 'Authorization': `Bearer ${token}` } }
                );

                if (visualsResponse.ok) {
                    const visualsData = await visualsResponse.json() as { value: Visual[] };
                    const visuals = visualsData.value;
                    
                    console.log(`   └─ Visuals: ${visuals.length}`);
                    
                    // Count visual types
                    visuals.forEach(v => {
                        analysis.visualTypes[v.type] = (analysis.visualTypes[v.type] || 0) + 1;
                        analysis.totalVisuals++;
                    });

                    // Analyze layout patterns
                    const topRowVisuals = visuals.filter(v => v.position.y < 100).length;
                    if (topRowVisuals >= 3) {
                        analysis.layoutPatterns.push('Top KPI Row');
                    }

                    analysis.pages.push({
                        name: page.displayName || page.name,
                        visualCount: visuals.length,
                        visuals: visuals.map(v => ({
                            type: v.type,
                            title: v.title,
                            position: v.position
                        }))
                    });
                } else {
                    console.log(`   └─ Could not fetch visuals (${visualsResponse.status})`);
                    analysis.pages.push({
                        name: page.displayName || page.name,
                        visualCount: 0,
                        error: 'Could not fetch visuals'
                    });
                }
            } catch (err) {
                console.log(`   └─ Error: ${err}`);
            }
        }

        // Print summary
        console.log('\n📊 VISUAL TYPES SUMMARY:');
        Object.entries(analysis.visualTypes)
            .sort((a, b) => b[1] - a[1])
            .forEach(([type, count]) => {
                console.log(`   ${type}: ${count}`);
            });

        if (analysis.layoutPatterns.length > 0) {
            console.log('\n🎨 LAYOUT PATTERNS DETECTED:');
            analysis.layoutPatterns.forEach(pattern => {
                console.log(`   ✓ ${pattern}`);
            });
        }

        return analysis;

    } catch (err) {
        console.error(`❌ Error analyzing report: ${err}`);
        return {
            reportId: report.id,
            reportName: report.name,
            error: String(err),
            pages: [],
            totalVisuals: 0
        };
    }
}

async function main() {
    try {
        const workspaceName = process.env.FABRIC_WORKSPACE_NAME || 'BZ Report Customer Embed Workspace';
        const targetDatasetName = 'Business Intelligence Reporting 1.0';

        console.log('🚀 Power BI Report Analysis Tool\n');
        console.log(`Target Workspace: ${workspaceName}`);
        console.log(`Target Dataset: ${targetDatasetName}\n`);

        // Get access token
        const token = await getAccessToken();

        // Find workspace
        const workspace = await findWorkspace(token, workspaceName);

        // Get datasets
        const datasets = await getDatasets(token, workspace.id);
        const targetDataset = datasets.find(ds => ds.name === targetDatasetName);

        if (!targetDataset) {
            throw new Error(`Dataset '${targetDatasetName}' not found`);
        }

        console.log(`🎯 Target Dataset: ${targetDataset.name}\n`);

        // Get reports for this dataset
        const reports = await getReportsForDataset(token, workspace.id, targetDataset.id);

        if (reports.length === 0) {
            console.log('⚠️  No reports found connected to this dataset');
            return;
        }

        // Analyze each report
        const allAnalyses = [];
        for (const report of reports) {
            const analysis = await analyzeReport(token, workspace.id, report);
            allAnalyses.push(analysis);
        }

        // Generate summary
        console.log('\n\n' + '='.repeat(80));
        console.log('📊 OVERALL ANALYSIS SUMMARY');
        console.log('='.repeat(80) + '\n');

        console.log(`Total Reports: ${reports.length}`);
        console.log(`Total Pages: ${allAnalyses.reduce((sum, a) => sum + a.pages.length, 0)}`);
        console.log(`Total Visuals: ${allAnalyses.reduce((sum, a) => sum + a.totalVisuals, 0)}`);

        // Aggregate visual types
        const allVisualTypes: Record<string, number> = {};
        allAnalyses.forEach(a => {
            Object.entries(a.visualTypes).forEach(([type, count]) => {
                allVisualTypes[type] = (allVisualTypes[type] || 0) + count;
            });
        });

        console.log('\n📊 ALL VISUAL TYPES USED:');
        Object.entries(allVisualTypes)
            .sort((a, b) => b[1] - a[1])
            .forEach(([type, count]) => {
                console.log(`   ${type}: ${count}`);
            });

        // Save detailed analysis to file
        const outputDir = path.join(process.cwd(), 'analysis-output');
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        const outputPath = path.join(outputDir, 'report-analysis.json');
        fs.writeFileSync(outputPath, JSON.stringify({
            workspace: workspace.name,
            dataset: targetDataset.name,
            timestamp: new Date().toISOString(),
            reports: allAnalyses,
            summary: {
                totalReports: reports.length,
                totalPages: allAnalyses.reduce((sum, a) => sum + a.pages.length, 0),
                totalVisuals: allAnalyses.reduce((sum, a) => sum + a.totalVisuals, 0),
                visualTypes: allVisualTypes
            }
        }, null, 2));

        console.log(`\n✅ Detailed analysis saved to: ${outputPath}\n`);

    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

main();
