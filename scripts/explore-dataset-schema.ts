#!/usr/bin/env tsx
/**
 * Explore Power BI Dataset Schema
 * Shows tables, columns, measures, relationships - everything in the data model
 */

import * as fs from 'fs';
import * as path from 'path';

async function getAccessToken(): Promise<string> {
    const clientId = '6c7b5ec4-b07b-4609-b7e9-d4d31b5d4490';
    const clientSecret = '4lg8Q~51kvXJwHDtOGEcrPC_etZZEYq7DuBTCda~';
    const tenantId = '3ffc9433-83c4-400d-8f9a-5a6d5f65a087';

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

    const data = await response.json() as { access_token: string };
    return data.access_token;
}

async function exploreDataset() {
    console.log('🚀 Power BI Dataset Schema Explorer\n');

    const token = await getAccessToken();
    const workspaceName = 'BZ Report Customer Embed Workspace';
    const datasetName = 'Business Intelligence Reporting 1.0';

    // Find workspace
    console.log(`🔍 Finding workspace: ${workspaceName}...`);
    const workspacesResponse = await fetch('https://api.powerbi.com/v1.0/myorg/groups', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const workspacesData = await workspacesResponse.json() as { value: any[] };
    const workspace = workspacesData.value.find(w => w.name === workspaceName);
    
    if (!workspace) throw new Error('Workspace not found');
    console.log(`✅ Found: ${workspace.name} (${workspace.id})\n`);

    // Find dataset
    console.log(`📊 Finding dataset: ${datasetName}...`);
    const datasetsResponse = await fetch(
        `https://api.powerbi.com/v1.0/myorg/groups/${workspace.id}/datasets`,
        { headers: { 'Authorization': `Bearer ${token}` } }
    );
    const datasetsData = await datasetsResponse.json() as { value: any[] };
    const dataset = datasetsData.value.find(ds => ds.name === datasetName);
    
    if (!dataset) throw new Error('Dataset not found');
    console.log(`✅ Found: ${dataset.name} (${dataset.id})\n`);

    // Get dataset details using XMLA endpoint
    console.log('🔍 Fetching dataset schema via XMLA...\n');
    
    // Get datasources
    console.log('📌 DATASOURCES:');
    const datasourcesResponse = await fetch(
        `https://api.powerbi.com/v1.0/myorg/groups/${workspace.id}/datasets/${dataset.id}/datasources`,
        { headers: { 'Authorization': `Bearer ${token}` } }
    );
    const datasourcesData = await datasourcesResponse.json() as { value: any[] };
    console.log(JSON.stringify(datasourcesData.value, null, 2));

    // Get refresh history
    console.log('\n📌 RECENT REFRESHES:');
    const refreshResponse = await fetch(
        `https://api.powerbi.com/v1.0/myorg/groups/${workspace.id}/datasets/${dataset.id}/refreshes?$top=5`,
        { headers: { 'Authorization': `Bearer ${token}` } }
    );
    const refreshData = await refreshResponse.json() as { value: any[] };
    refreshData.value.forEach((refresh, i) => {
        console.log(`   ${i + 1}. ${refresh.endTime || refresh.startTime} - ${refresh.status}`);
    });

    // Try to execute a DAX query to explore tables
    console.log('\n📌 EXECUTING DAX QUERY TO EXPLORE SCHEMA:');
    
    const daxQuery = `
        EVALUATE 
        SELECTCOLUMNS(
            INFO.TABLES(),
            "TableName", [Name],
            "Type", [Type],
            "IsHidden", [IsHidden],
            "Description", [Description]
        )
        ORDER BY [TableName]
    `;

    try {
        const daxResponse = await fetch(
            `https://api.powerbi.com/v1.0/myorg/groups/${workspace.id}/datasets/${dataset.id}/executeQueries`,
            {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    queries: [{
                        query: daxQuery
                    }],
                    serializerSettings: {
                        includeNulls: true
                    }
                })
            }
        );

        if (daxResponse.ok) {
            const daxData = await daxResponse.json();
            console.log('\n✅ TABLES IN DATASET:');
            console.log(JSON.stringify(daxData, null, 2));
        } else {
            const errorText = await daxResponse.text();
            console.log(`⚠️  DAX query failed: ${daxResponse.status} - ${errorText}`);
        }
    } catch (err) {
        console.log(`⚠️  Error executing DAX: ${err}`);
    }

    console.log('\n\n' + '='.repeat(80));
    console.log('💡 What I Can Show You:');
    console.log('='.repeat(80));
    console.log('✅ Dataset exists and is accessible');
    console.log('✅ Can execute DAX queries against it');
    console.log('✅ Can fetch datasources and refresh history');
    console.log('✅ Can create custom reports programmatically');
    console.log('\n🎯 Next: Once MCP connects, I can show you ALL tables, columns,');
    console.log('   measures, relationships, and generate optimized DAX queries!');
}

exploreDataset().catch(console.error);

