/**
 * Fabric XMLA Data Client
 * 
 * Queries Fabric semantic models using XMLA endpoints (NOT REST API).
 * This approach works with service principals and has no row/rate limits.
 * 
 * Supports:
 * - Ventura_Aerospace (GlobalShop data)
 * - Business Intelligence Reporting 1.0 (BZ Report Customer Embed)
 */

import { ConfidentialClientApplication } from '@azure/msal-node';
import { spawn } from 'child_process';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';

// Define Dataset Configuration
export const FABRIC_DATASETS = {
  VENTURA: {
    id: '9f26336f-7780-4127-b9a0-d2397000f156',
    name: 'Ventura_Aerospace',
    description: 'GlobalShop ERP data for Ventura Aerospace'
  },
  BI_REPORTING: {
    id: 'a2bc7733-838a-42a5-982d-817a994b3038',
    name: 'Business Intelligence Reporting 1.0',
    description: 'Main BI Reporting Dataset for BookingZone'
  }
} as const;

/**
 * Fabric XMLA Client
 * Uses Tabular Editor CLI to execute DAX queries via XMLA endpoint
 */
export class FabricXMLAClient {
  private msalClient: ConfidentialClientApplication;
  private workspaceName: string;
  private tabularEditorPath: string;
  private accessToken: string | null = null;
  private tokenExpiry: Date | null = null;

  constructor() {
    const clientId = process.env.FABRIC_CLIENT_ID;
    const clientSecret = process.env.FABRIC_CLIENT_SECRET;
    const tenantId = process.env.FABRIC_TENANT_ID;

    if (!clientId || !clientSecret || !tenantId) {
      throw new Error('Fabric credentials not configured. Set FABRIC_CLIENT_ID, FABRIC_CLIENT_SECRET, FABRIC_TENANT_ID in .env.local');
    }

    // Default to BZ workspace if not specified
    this.workspaceName = process.env.FABRIC_WORKSPACE_NAME || 'BZ Report Customer Embed Workspace';

    // Tabular Editor path (check env var, then portable install, then default)
    this.tabularEditorPath = process.env.TABULAR_EDITOR_PATH || 
      'C:\\TabularEditor\\TabularEditor.exe';

    this.msalClient = new ConfidentialClientApplication({
      auth: {
        clientId,
        authority: `https://login.microsoftonline.com/${tenantId}`,
        clientSecret
      }
    });
  }

  /**
   * Get access token for XMLA endpoint
   */
  private async getAccessToken(): Promise<string> {
    // Return cached token if still valid
    if (this.accessToken && this.tokenExpiry && this.tokenExpiry > new Date()) {
      return this.accessToken;
    }

    const result = await this.msalClient.acquireTokenByClientCredential({
      scopes: ['https://analysis.windows.net/powerbi/api/.default']
    });

    if (!result || !result.accessToken) {
      throw new Error('Failed to acquire Fabric access token');
    }

    this.accessToken = result.accessToken;
    this.tokenExpiry = result.expiresOn || new Date(Date.now() + 3600000);

    console.log('✅ Fabric XMLA token acquired, expires:', this.tokenExpiry);

    return this.accessToken;
  }

  /**
   * Execute DAX query on a Fabric dataset via XMLA
   */
  async executeDaxQuery(
    datasetName: string,
    daxQuery: string,
    options: { timeout?: number } = {}
  ): Promise<any[]> {
    const timeout = options.timeout || 60000; // 60 seconds for XMLA queries

    console.log(`\n📊 Executing DAX query on ${datasetName} (Workspace: ${this.workspaceName})...`);
    console.log(`Query preview: ${daxQuery.substring(0, 100)}...`);

    // Get token
    const token = await this.getAccessToken();

    // XMLA endpoint format for Fabric: powerbi://api.powerbi.com/v1.0/myorg/{WorkspaceName}
    const endpoint = `powerbi://api.powerbi.com/v1.0/myorg/${this.workspaceName}`;
    
    // Use token for connection (Tabular Editor CLI preferred method)
    const connectionString = `Provider=MSOLAP;Data Source=${endpoint};Password=${token}`;

    // Create temp script file
    const scriptId = Math.random().toString(36).substring(7);
    const scriptPath = path.join(os.tmpdir(), `dax-query-${scriptId}.csx`);
    const outputPath = path.join(os.tmpdir(), `dax-result-${scriptId}.json`);

    // Create C# script for Tabular Editor to execute DAX and export to JSON
    const script = `
var query = @"${daxQuery.replace(/"/g, '""')}";
var outputPath = @"${outputPath.replace(/\\/g, '\\\\')}";

try {
    // Use ExecuteReader to run DAX
    var reader = Model.Database.ExecuteReader(query);
    var rows = new List<Dictionary<string, object>>();
    
    if (reader != null) {
        while (reader.Read()) {
            var row = new Dictionary<string, object>();
            for (int i = 0; i < reader.FieldCount; i++) {
                var fieldName = reader.GetName(i);
                var fieldValue = reader.IsDBNull(i) ? null : reader.GetValue(i);
                row[fieldName] = fieldValue;
            }
            rows.Add(row);
        }
        reader.Close();
    }
    
    // Serialize to JSON
    var json = Newtonsoft.Json.JsonConvert.SerializeObject(new {
        success = true,
        rowCount = rows.Count,
        data = rows
    }, Newtonsoft.Json.Formatting.None);
    
    System.IO.File.WriteAllText(outputPath, json);
} catch (Exception ex) {
    var errorJson = Newtonsoft.Json.JsonConvert.SerializeObject(new {
        success = false,
        error = ex.Message,
        stackTrace = ex.StackTrace
    });
    System.IO.File.WriteAllText(outputPath, errorJson);
    Error("Query failed: " + ex.Message);
}
`;

    await fs.writeFile(scriptPath, script, 'utf-8');

    // Execute Tabular Editor CLI
    return new Promise<any[]>((resolve, reject) => {
      const args = [
        connectionString,
        datasetName,
        '-S',
        scriptPath
      ];

      const teProcess = spawn(this.tabularEditorPath, args, {
        cwd: os.tmpdir(),
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true
      });

      const timeoutId = setTimeout(() => {
        teProcess.kill();
        reject(new Error(`Tabular Editor CLI timeout after ${timeout}ms`));
      }, timeout);

      let stderr = '';
      let stdout = '';
      
      teProcess.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      teProcess.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      teProcess.on('close', async (code) => {
        clearTimeout(timeoutId);
        
        // Check results
        try {
          // Read output file if it exists
          const resultJson = await fs.readFile(outputPath, 'utf-8').catch(() => null);
          
          // Clean up temp files
          await fs.unlink(scriptPath).catch(() => {});
          if (resultJson) await fs.unlink(outputPath).catch(() => {});

          if (resultJson) {
            const result = JSON.parse(resultJson);
            if (result.success) {
              resolve(result.data);
            } else {
              reject(new Error(`DAX query failed: ${result.error}`));
            }
          } else {
            const errorOutput = stderr || stdout || "No output captured";
            reject(new Error(`Tabular Editor failed (Exit Code ${code}). Output: ${errorOutput.substring(0, 1000)}`));
          }
        } catch (err: any) {
            reject(new Error(`Error processing results: ${err.message}`));
        }
      });

      teProcess.on('error', (err) => {
        clearTimeout(timeoutId);
        reject(new Error(`Failed to spawn Tabular Editor: ${err.message}`));
      });
    });
  }

  /**
   * Execute a generic C# script via Tabular Editor CLI
   * Useful for model modifications (TOM) like adding measures, tables, etc.
   */
  async executeScript(
    datasetName: string,
    csharpScript: string,
    options: { timeout?: number } = {}
  ): Promise<string> {
    const timeout = options.timeout || 120000; // 2 minutes for model updates

    console.log(`\n🔧 Executing TOM Script on ${datasetName} (Workspace: ${this.workspaceName})...`);
    
    // Get token
    const token = await this.getAccessToken();

    // Endpoint
    const endpoint = `powerbi://api.powerbi.com/v1.0/myorg/${this.workspaceName}`;
    const connectionString = `Provider=MSOLAP;Data Source=${endpoint};Password=${token}`;

    // Create temp script file
    const scriptId = Math.random().toString(36).substring(7);
    const scriptPath = path.join(os.tmpdir(), `te-script-${scriptId}.csx`);

    await fs.writeFile(scriptPath, csharpScript, 'utf-8');

    // Execute Tabular Editor CLI
    return new Promise<string>((resolve, reject) => {
      const args = [
        connectionString,
        datasetName,
        '-S',
        scriptPath,
        '-V' // Verbose output
      ];

      // console.log('   Spawn args:', args.slice(1).join(' '));

      const teProcess = spawn(this.tabularEditorPath, args, {
        cwd: os.tmpdir(),
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true
      });

      const timeoutId = setTimeout(() => {
        teProcess.kill();
        reject(new Error(`Tabular Editor CLI timeout after ${timeout}ms`));
      }, timeout);

      let stdout = '';
      let stderr = '';
      
      teProcess.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      teProcess.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      teProcess.on('close', async (code) => {
        clearTimeout(timeoutId);
        
        // Clean up
        await fs.unlink(scriptPath).catch(() => {});

        if (code === 0) {
          console.log('   ✅ Script executed successfully');
          resolve(stdout);
        } else {
          const errorOutput = stderr || stdout || "No output";
          reject(new Error(`Tabular Editor failed (Exit Code ${code}). Output: ${errorOutput.substring(0, 2000)}`));
        }
      });

      teProcess.on('error', (err) => {
        clearTimeout(timeoutId);
        reject(new Error(`Failed to spawn Tabular Editor: ${err.message}`));
      });
    });
  }

  /**
   * Execute a generic REST API call to Power BI Service
   */
  async executeRestApi(
    path: string, 
    method: 'GET' | 'POST' | 'DELETE' = 'GET', 
    body?: any
  ): Promise<any> {
    const token = await this.getAccessToken();
    const url = `https://api.powerbi.com/v1.0/myorg/${path.startsWith('/') ? path.substring(1) : path}`;
    
    console.log(`\n🌐 REST API: ${method} ${url}`);

    const response = await fetch(url, {
      method,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: body ? JSON.stringify(body) : undefined
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`REST API failed: ${response.status} ${response.statusText} - ${text}`);
    }

    return response.json();
  }
}

// Singleton instance
let client: FabricXMLAClient | null = null;

export function getFabricClient() {
  if (!client) client = new FabricXMLAClient();
  return client;
}
