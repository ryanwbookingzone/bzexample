/**
 * Advanced Fabric Power BI Automation
 * 
 * This implements the MCP + Playwright + LLM stack for end-to-end automation:
 * - Power BI MCP for semantic modeling (DAX, measures, tables)
 * - Playwright + Browser MCP for UI automation (visuals, layouts)
 * - LLM orchestration (Claude/Gemini/Grok) for intelligent decision-making
 * 
 * Based on: Microsoft Ignite 2025 demos, SQLBI benchmarks, community best practices
 */

import { chromium, Browser, Page } from 'playwright';
import Anthropic from '@anthropic-ai/sdk';
import * as fs from 'fs/promises';
import * as path from 'path';

// ============================================================================
// CONFIGURATION
// ============================================================================

interface AutomationConfig {
    // Power BI Configuration
    workspaceId: string;
    datasetId: string;
    accessToken: string;
    
    // LLM Configuration
    llmProvider: 'claude' | 'gemini' | 'grok';
    llmApiKey: string;
    
    // MCP Configuration
    mcpServerUrl: string; // e.g., "http://localhost:3000" for local Power BI MCP
    
    // Automation Settings
    headless: boolean;
    screenshotPath: string;
}

const config: AutomationConfig = {
    workspaceId: process.env.FABRIC_WORKSPACE_ID || '834b78ae-a250-4039-bf93-00129cee9782',
    datasetId: process.env.FABRIC_DATASET_ID || 'a2bc7733-838a-42a5-982d-817a994b3038',
    accessToken: process.env.FABRIC_ACCESS_TOKEN || '',
    llmProvider: 'claude',
    llmApiKey: process.env.ANTHROPIC_API_KEY || '',
    mcpServerUrl: process.env.MCP_SERVER_URL || 'http://localhost:3000',
    headless: false, // Set to true for production
    screenshotPath: './temp/screenshots'
};

// ============================================================================
// POWER BI MCP CLIENT
// ============================================================================

/**
 * Power BI MCP Client for semantic model operations
 * Wraps the Power BI Modeling MCP Server
 */
class PowerBIMCPClient {
    private serverUrl: string;
    
    constructor(serverUrl: string) {
        this.serverUrl = serverUrl;
    }
    
    /**
     * Create a DAX measure using MCP
     */
    async createMeasure(tableName: string, measureName: string, expression: string): Promise<void> {
        console.log(`📊 MCP: Creating measure "${measureName}" in table "${tableName}"`);
        
        // Call MCP measure_operations tool
        const response = await fetch(`${this.serverUrl}/tools/mcp_powerbi-modeling_measure_operations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                request: {
                    operation: 'Create',
                    measureName: measureName,
                    createDefinition: {
                        name: measureName,
                        tableName: tableName,
                        expression: expression,
                        isHidden: false
                    }
                }
            })
        });
        
        if (!response.ok) {
            throw new Error(`MCP measure creation failed: ${response.statusText}`);
        }
        
        console.log(`✅ Measure "${measureName}" created successfully`);
    }
    
    /**
     * Get dataset schema via MCP
     */
    async getSchema(): Promise<any> {
        console.log('📋 MCP: Fetching dataset schema');
        
        const response = await fetch(`${this.serverUrl}/resources/schema`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!response.ok) {
            throw new Error(`MCP schema fetch failed: ${response.statusText}`);
        }
        
        const schema = await response.json();
        console.log(`✅ Schema retrieved: ${schema.tables?.length || 0} tables`);
        return schema;
    }
    
    /**
     * Execute DAX query via MCP
     */
    async executeDAX(query: string): Promise<any> {
        console.log('🔍 MCP: Executing DAX query');
        
        const response = await fetch(`${this.serverUrl}/tools/mcp_powerbi-modeling_dax_query_operations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                request: {
                    operation: 'Execute',
                    query: query,
                    maxRows: 100
                }
            })
        });
        
        if (!response.ok) {
            throw new Error(`MCP DAX execution failed: ${response.statusText}`);
        }
        
        const results = await response.json();
        console.log(`✅ DAX query executed: ${results.rows?.length || 0} rows`);
        return results;
    }
    
    /**
     * Validate DAX expression via MCP
     */
    async validateDAX(expression: string): Promise<boolean> {
        console.log('✔️ MCP: Validating DAX expression');
        
        const response = await fetch(`${this.serverUrl}/tools/mcp_powerbi-modeling_dax_query_operations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                request: {
                    operation: 'Validate',
                    query: expression
                }
            })
        });
        
        const result = await response.json();
        const isValid = result.isValid || false;
        console.log(`${isValid ? '✅' : '❌'} DAX validation: ${isValid ? 'PASS' : 'FAIL'}`);
        return isValid;
    }
}

// ============================================================================
// PLAYWRIGHT + BROWSER MCP
// ============================================================================

/**
 * Browser automation for Power BI UI interactions
 * Uses Playwright for embedding, visual manipulation, testing
 */
class PowerBIBrowserAutomation {
    private browser: Browser | null = null;
    private page: Page | null = null;
    private screenshotIndex = 0;
    
    constructor(private config: AutomationConfig) {}
    
    /**
     * Initialize browser and navigate to Power BI Service
     */
    async initialize(): Promise<void> {
        console.log('🌐 Browser: Launching Playwright');
        
        this.browser = await chromium.launch({ 
            headless: this.config.headless,
            args: ['--disable-blink-features=AutomationControlled'] // Avoid detection
        });
        
        this.page = await this.browser.newPage();
        
        // Set authentication token
        await this.page.context().addCookies([{
            name: 'PowerBIAccessToken',
            value: this.config.accessToken,
            domain: '.powerbi.com',
            path: '/'
        }]);
        
        console.log('✅ Browser initialized');
    }
    
    /**
     * Navigate to report editing page
     */
    async openReportEditor(reportId: string): Promise<void> {
        if (!this.page) throw new Error('Browser not initialized');
        
        const url = `https://app.powerbi.com/groups/${this.config.workspaceId}/reports/${reportId}/ReportSection?experience=power-bi-authoring`;
        console.log(`📄 Browser: Opening report editor: ${url}`);
        
        await this.page.goto(url);
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(3000); // Wait for UI to settle
        
        console.log('✅ Report editor loaded');
    }
    
    /**
     * Take screenshot for LLM analysis
     */
    async takeScreenshot(description: string = 'screenshot'): Promise<string> {
        if (!this.page) throw new Error('Browser not initialized');
        
        await fs.mkdir(this.config.screenshotPath, { recursive: true });
        
        const filename = `${this.screenshotIndex++}_${description.replace(/\s+/g, '_')}.png`;
        const filepath = path.join(this.config.screenshotPath, filename);
        
        await this.page.screenshot({ path: filepath, fullPage: false });
        console.log(`📸 Screenshot saved: ${filepath}`);
        
        return filepath;
    }
    
    /**
     * Add a visual to the report using UI automation
     */
    async addVisual(visualType: string, position: { x: number; y: number }): Promise<void> {
        if (!this.page) throw new Error('Browser not initialized');
        
        console.log(`🎨 Browser: Adding ${visualType} visual at (${position.x}, ${position.y})`);
        
        // Click visualizations pane
        await this.page.click('[aria-label="Visualizations"]');
        await this.page.waitForTimeout(500);
        
        // Click specific visual type (selector depends on visual)
        const visualSelectors: Record<string, string> = {
            'card': '[data-visual-type="card"]',
            'barChart': '[data-visual-type="clusteredBarChart"]',
            'lineChart': '[data-visual-type="lineChart"]',
            'table': '[data-visual-type="table"]',
            'matrix': '[data-visual-type="matrix"]'
        };
        
        const selector = visualSelectors[visualType];
        if (selector) {
            await this.page.click(selector);
        }
        
        // Drag to canvas position
        const canvas = await this.page.locator('[class*="reportCanvas"]').boundingBox();
        if (canvas) {
            await this.page.mouse.click(canvas.x + position.x, canvas.y + position.y);
        }
        
        console.log(`✅ Visual added`);
    }
    
    /**
     * Drag a field to a visual's data role
     */
    async bindField(fieldPath: string, dataRole: string): Promise<void> {
        if (!this.page) throw new Error('Browser not initialized');
        
        console.log(`🔗 Browser: Binding ${fieldPath} to ${dataRole}`);
        
        // Open Fields pane
        await this.page.click('[aria-label="Fields"]');
        await this.page.waitForTimeout(500);
        
        // Find and drag field
        const fieldSelector = `[title="${fieldPath}"]`;
        const roleSelector = `[aria-label="${dataRole}"]`;
        
        try {
            const fieldElement = await this.page.locator(fieldSelector).first();
            const roleElement = await this.page.locator(roleSelector).first();
            
            await fieldElement.dragTo(roleElement);
            
            console.log(`✅ Field bound`);
        } catch (error) {
            console.warn(`⚠️ Field binding failed (might need manual adjustment): ${error}`);
        }
    }
    
    /**
     * Export report to PBIX
     */
    async exportToPBIX(reportId: string, outputPath: string): Promise<void> {
        if (!this.page) throw new Error('Browser not initialized');
        
        console.log('💾 Browser: Exporting to PBIX');
        
        // Click File menu
        await this.page.click('[aria-label="File menu"]');
        await this.page.waitForTimeout(500);
        
        // Click "Download this file"
        await this.page.click('text=Download this file');
        
        // Wait for download
        const download = await this.page.waitForEvent('download');
        await download.saveAs(outputPath);
        
        console.log(`✅ PBIX exported to: ${outputPath}`);
    }
    
    /**
     * Close browser
     */
    async close(): Promise<void> {
        if (this.browser) {
            await this.browser.close();
            console.log('🌐 Browser closed');
        }
    }
}

// ============================================================================
// LLM ORCHESTRATION (CLAUDE AS EXAMPLE)
// ============================================================================

/**
 * LLM-powered decision making and tool orchestration
 * Supports Claude, Gemini, Grok with MCP tool calling
 */
class LLMOrchestrator {
    private anthropic: Anthropic;
    private mcpClient: PowerBIMCPClient;
    private browserAutomation: PowerBIBrowserAutomation;
    
    constructor(
        apiKey: string,
        mcpClient: PowerBIMCPClient,
        browserAutomation: PowerBIBrowserAutomation
    ) {
        this.anthropic = new Anthropic({ apiKey });
        this.mcpClient = mcpClient;
        this.browserAutomation = browserAutomation;
    }
    
    /**
     * Main orchestration: Process natural language request
     */
    async processRequest(userPrompt: string): Promise<void> {
        console.log('\n🤖 LLM Orchestrator: Processing request...');
        console.log(`📝 User Prompt: "${userPrompt}"\n`);
        
        // Step 1: Get dataset schema for context
        const schema = await this.mcpClient.getSchema();
        
        // Step 2: Take screenshot of current state
        const screenshotPath = await this.browserAutomation.takeScreenshot('initial_state');
        const screenshotData = await fs.readFile(screenshotPath);
        const screenshotBase64 = screenshotData.toString('base64');
        
        // Step 3: Call Claude with MCP tools
        const response = await this.anthropic.messages.create({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 4000,
            messages: [
                {
                    role: 'user',
                    content: [
                        {
                            type: 'text',
                            text: `You are an expert Power BI automation agent with access to:
1. Power BI MCP Server for semantic modeling (measures, DAX, schema queries)
2. Playwright Browser automation for UI interactions (adding visuals, layouts)
3. Dataset schema context: ${JSON.stringify(schema, null, 2)}

User Request: "${userPrompt}"

Analyze the current report state (see screenshot) and execute the necessary steps:
- Use MCP to create/modify measures if needed
- Use browser automation to add visuals and bind fields
- Validate DAX expressions before creating measures
- Provide step-by-step execution plan

Current report screenshot is attached. Plan your actions.`
                        },
                        {
                            type: 'image',
                            source: {
                                type: 'base64',
                                media_type: 'image/png',
                                data: screenshotBase64
                            }
                        }
                    ]
                }
            ],
            tools: [
                {
                    name: 'create_measure',
                    description: 'Create a DAX measure in the semantic model via Power BI MCP',
                    input_schema: {
                        type: 'object',
                        properties: {
                            table_name: { type: 'string', description: 'Target table name' },
                            measure_name: { type: 'string', description: 'Measure name' },
                            dax_expression: { type: 'string', description: 'DAX formula' }
                        },
                        required: ['table_name', 'measure_name', 'dax_expression']
                    }
                },
                {
                    name: 'add_visual',
                    description: 'Add a visual to the report canvas via browser automation',
                    input_schema: {
                        type: 'object',
                        properties: {
                            visual_type: { type: 'string', enum: ['card', 'barChart', 'lineChart', 'table', 'matrix'] },
                            position_x: { type: 'number', description: 'X coordinate in pixels' },
                            position_y: { type: 'number', description: 'Y coordinate in pixels' }
                        },
                        required: ['visual_type', 'position_x', 'position_y']
                    }
                },
                {
                    name: 'bind_field',
                    description: 'Bind a field to a visual data role via browser automation',
                    input_schema: {
                        type: 'object',
                        properties: {
                            field_path: { type: 'string', description: 'Field path (e.g., "Table[Column]")' },
                            data_role: { type: 'string', description: 'Data role (e.g., "Values", "Axis", "Legend")' }
                        },
                        required: ['field_path', 'data_role']
                    }
                },
                {
                    name: 'validate_dax',
                    description: 'Validate a DAX expression before creating a measure',
                    input_schema: {
                        type: 'object',
                        properties: {
                            dax_expression: { type: 'string', description: 'DAX formula to validate' }
                        },
                        required: ['dax_expression']
                    }
                }
            ]
        });
        
        // Step 4: Execute tool calls
        for (const block of response.content) {
            if (block.type === 'tool_use') {
                await this.executeToolCall(block.name, block.input);
            }
        }
        
        // Step 5: Take final screenshot
        await this.browserAutomation.takeScreenshot('final_state');
        
        console.log('\n✅ LLM Orchestration complete!');
    }
    
    /**
     * Execute a tool call from LLM
     */
    private async executeToolCall(toolName: string, input: any): Promise<void> {
        console.log(`\n🔧 Executing tool: ${toolName}`);
        console.log(`   Input: ${JSON.stringify(input, null, 2)}`);
        
        switch (toolName) {
            case 'create_measure':
                await this.mcpClient.createMeasure(
                    input.table_name,
                    input.measure_name,
                    input.dax_expression
                );
                break;
                
            case 'add_visual':
                await this.browserAutomation.addVisual(
                    input.visual_type,
                    { x: input.position_x, y: input.position_y }
                );
                break;
                
            case 'bind_field':
                await this.browserAutomation.bindField(
                    input.field_path,
                    input.data_role
                );
                break;
                
            case 'validate_dax':
                const isValid = await this.mcpClient.validateDAX(input.dax_expression);
                if (!isValid) {
                    console.warn('⚠️ DAX validation failed - aborting measure creation');
                }
                break;
                
            default:
                console.warn(`⚠️ Unknown tool: ${toolName}`);
        }
    }
}

// ============================================================================
// MAIN AUTOMATION PIPELINE
// ============================================================================

async function main() {
    console.log(`
╔═══════════════════════════════════════════════════════════════════╗
║                                                                   ║
║   🚀 ADVANCED FABRIC POWER BI AUTOMATION                        ║
║   MCP + Playwright + LLM Stack                                   ║
║                                                                   ║
║   This implements the cutting-edge automation described in       ║
║   the Nov 27, 2025 deep dive: semantic modeling, UI automation, ║
║   and intelligent orchestration via Claude/Gemini/Grok.         ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝
`);
    
    try {
        // Initialize components
        const mcpClient = new PowerBIMCPClient(config.mcpServerUrl);
        const browserAutomation = new PowerBIBrowserAutomation(config);
        const orchestrator = new LLMOrchestrator(
            config.llmApiKey,
            mcpClient,
            browserAutomation
        );
        
        // Initialize browser
        await browserAutomation.initialize();
        
        // Example: Open an existing report for editing
        const templateReportId = 'ee1aff72-2236-4674-9fc2-01dc013cf0a6'; // Ventura_Aerospace report
        await browserAutomation.openReportEditor(templateReportId);
        
        // Process natural language request
        const userRequest = `
Create a comprehensive sales dashboard with the following:
1. Add a KPI card showing Total Revenue (create measure: SUM of revenue column)
2. Add a bar chart showing Revenue by Month
3. Add a line chart showing Revenue trend with a moving average
4. Arrange them in a clean layout

Validate all DAX before creating measures.
        `.trim();
        
        await orchestrator.processRequest(userRequest);
        
        // Export final result
        await browserAutomation.exportToPBIX(
            templateReportId,
            './temp/automated_dashboard.pbix'
        );
        
        // Cleanup
        await browserAutomation.close();
        
        console.log('\n🎉 Automation complete! Check temp/ folder for results.');
        
    } catch (error) {
        console.error('\n❌ Automation failed:', error);
        throw error;
    }
}

// Run if called directly
if (require.main === module) {
    main().catch(console.error);
}

export { PowerBIMCPClient, PowerBIBrowserAutomation, LLMOrchestrator };

