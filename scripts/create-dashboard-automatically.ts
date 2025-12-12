import { ConfidentialClientApplication } from '@azure/msal-node';
import { promises as fs } from 'fs';

const config = {
    auth: {
        clientId: '6c7b5ec4-b07b-4609-b7e9-d4d31b5d4490',
        authority: 'https://login.microsoftonline.com/3ffc9433-83c4-400d-8f9a-5a6d5f65a087',
        clientSecret: '4lg8Q~51kvXJwHDtOGEcrPC_etZZEYq7DuBTCda~'
    }
};

const workspaceId = '834b78ae-a250-4039-bf93-00129cee9782';
const datasetId = 'a2bc7733-838a-42a5-982d-817a994b3038'; // Your dataset

async function getAccessToken() {
    const cca = new ConfidentialClientApplication(config);
    const tokenResponse = await cca.acquireTokenByClientCredential({
        scopes: ['https://analysis.windows.net/powerbi/api/.default']
    });
    return tokenResponse?.accessToken;
}

// Generate a complete report definition with visuals
function generateReportDefinition(datasetId: string, reportName: string) {
    return {
        name: reportName,
        datasetId: datasetId,
        // This is the PBIR (Power BI Report) JSON format
        definition: {
            version: "1.0",
            dataModelBindings: [
                {
                    datasetId: datasetId
                }
            ],
            pages: [
                {
                    name: "Dashboard",
                    displayName: "Executive Dashboard",
                    width: 1280,
                    height: 720,
                    visualContainers: [
                        // KPI Card 1: Total Revenue
                        {
                            x: 0,
                            y: 0,
                            z: 0,
                            width: 250,
                            height: 150,
                            config: JSON.stringify({
                                name: "card_revenue",
                                title: "Total Revenue",
                                singleVisual: {
                                    visualType: "card",
                                    projections: {
                                        values: [
                                            {
                                                queryRef: "Sum(TotalCost)"
                                            }
                                        ]
                                    }
                                }
                            })
                        },
                        // KPI Card 2: Total Count
                        {
                            x: 270,
                            y: 0,
                            z: 1,
                            width: 250,
                            height: 150,
                            config: JSON.stringify({
                                name: "card_count",
                                title: "Total Records",
                                singleVisual: {
                                    visualType: "card",
                                    projections: {
                                        values: [
                                            {
                                                queryRef: "Count()"
                                            }
                                        ]
                                    }
                                }
                            })
                        },
                        // Bar Chart: Revenue by Category
                        {
                            x: 0,
                            y: 170,
                            z: 2,
                            width: 600,
                            height: 400,
                            config: JSON.stringify({
                                name: "bar_chart",
                                title: "Revenue by Category",
                                singleVisual: {
                                    visualType: "barChart",
                                    projections: {
                                        category: [
                                            {
                                                queryRef: "Category"
                                            }
                                        ],
                                        values: [
                                            {
                                                queryRef: "Sum(TotalCost)"
                                            }
                                        ]
                                    }
                                }
                            })
                        },
                        // Line Chart: Trend over Time
                        {
                            x: 620,
                            y: 170,
                            z: 3,
                            width: 600,
                            height: 400,
                            config: JSON.stringify({
                                name: "line_chart",
                                title: "Trend Over Time",
                                singleVisual: {
                                    visualType: "lineChart",
                                    projections: {
                                        category: [
                                            {
                                                queryRef: "Date"
                                            }
                                        ],
                                        values: [
                                            {
                                                queryRef: "Sum(TotalCost)"
                                            }
                                        ]
                                    }
                                }
                            })
                        }
                    ]
                }
            ],
            config: JSON.stringify({
                theme: {
                    name: "Default"
                }
            })
        }
    };
}

async function createReportWithVisuals() {
    console.log('🚀 Creating Power BI Dashboard Automatically...\n');
    
    try {
        // Get token
        console.log('1️⃣ Getting access token...');
        const token = await getAccessToken();
        if (!token) {
            throw new Error('Failed to get access token');
        }
        console.log('✅ Token acquired\n');
        
        // Create report with visuals
        console.log('2️⃣ Creating report with visuals...');
        const reportName = `Auto Dashboard ${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}`;
        const reportDef = generateReportDefinition(datasetId, reportName);
        
        const createUrl = `https://api.powerbi.com/v1.0/myorg/groups/${workspaceId}/reports`;
        
        const response = await fetch(createUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(reportDef)
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to create report: ${response.status} - ${errorText}`);
        }
        
        const newReport = await response.json();
        console.log('✅ Report created successfully!\n');
        console.log('📊 Report Details:');
        console.log(`   Name: ${newReport.name}`);
        console.log(`   ID: ${newReport.id}`);
        console.log(`   Web URL: ${newReport.webUrl}`);
        console.log('\n🎉 Your dashboard is ready! Open the URL above to view it.\n');
        
    } catch (error: any) {
        console.error('❌ Error:', error.message);
        throw error;
    }
}

// Run it
createReportWithVisuals();

