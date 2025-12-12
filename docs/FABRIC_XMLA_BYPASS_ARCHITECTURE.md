# Fabric XMLA "Bypass" Integration Strategy
## Product Requirements Document & Technical Specification

### 1. Executive Summary
**The Problem:**
Standard integrations with Power BI/Fabric often fail due to:
1.  **Interactive Login Requirements:** Tools relying on user delegation often trigger browser popups (`AADSTS500113: No reply address`) which fail in headless/agent environments.
2.  **REST API Limitations:** The standard `admin/datasets/executeQueries` endpoint **does not support Service Principals**, requiring a "master user" account with 2FA disabled (security risk).
3.  **MCP Tool Flakiness:** Local MCP servers (`powerbi-modeling`) often time out during the initial connection handshake or require manual local configuration.

**The Solution (The "Bypass"):**
We implemented a **Direct XMLA Client** that bypasses the standard Power BI REST API and local MCP tools entirely. It uses a "Hybrid CLI" approach:
1.  **Authentication:** Uses `@azure/msal-node` to acquire a raw Azure AD Access Token via **Service Principal** (Client ID + Secret).
2.  **Transport:** Uses **Tabular Editor CLI** (local binary) to establish the XMLA connection using the token.
3.  **Execution:** Spawns a child process to execute DAX queries directly against the XMLA endpoint.

**Result:**
*   ✅ **Zero User Interaction:** Fully automated, headless authentication.
*   ✅ **No Row Limits:** XMLA endpoints bypass the 100k row limit of REST APIs.
*   ✅ **Service Principal Support:** Works with secure, non-interactive credentials.
*   ✅ **Stability:** Eliminates "tool timeouts" by managing the connection process directly in code.

---

### 2. Technical Architecture

```mermaid
graph TD
    A[Node.js App (BookingZone/FIP)] -->|1. Request Token| B[Azure AD (MSAL)]
    B -->|2. Return Bearer Token| A
    A -->|3. Spawn Process| C[Tabular Editor CLI]
    C -->|4. XMLA Connection (Provider=MSOLAP)| D[Power BI / Fabric Service]
    D -->|5. Execute DAX| E[Ventura_Aerospace Dataset]
    E -->|6. Return JSON Data| C
    C -->|7. Stdout/File| A
```

### 3. Implementation Requirements

#### A. Dependencies
*   **Node.js Runtime**
*   **Tabular Editor 2 or 3** (Portable or Installed)
    *   Path: `C:\TabularEditor\TabularEditor.exe`
*   **NPM Packages:**
    *   `@azure/msal-node` (for authentication)

#### B. Environment Variables (.env.local)
```bash
# Azure AD App Credentials (Service Principal)
FABRIC_CLIENT_ID=6c7b5ec4-b07b-4609-b7e9-d4d31b5d4490
FABRIC_TENANT_ID=3ffc9433-83c4-400d-8f9a-5a6d5f65a087
FABRIC_CLIENT_SECRET=4lg8Q~51kvXJwHDtOGEcrPC_etZZEYq7DuBTCda~

# Target Workspace
FABRIC_WORKSPACE_NAME=BZ Report Customer Embed Workspace
# Dataset: Business Intelligence Reporting 1.0
```

#### C. Core Logic (`src/lib/fabric-xmla-client.ts`)
The client follows this logic flow:
1.  **Auth:** Checks for cached token -> if expired, calls `msalClient.acquireTokenByClientCredential`.
2.  **Script Gen:** Generates a temporary C# script (`.csx`) that uses `Model.Database.ExecuteReader(daxQuery)` and serializes results to JSON.
3.  **Execution:** Calls `TabularEditor.exe "Provider=MSOLAP;Data Source=...;Password={token}" "Dataset" -S script.csx`.
4.  **Cleanup:** Deletes temp scripts and returns parsed JSON.

---

### 4. Deployment Steps for BookingZone & FIP

To apply this exact fix:

1.  **Install Dependencies:**
    ```bash
    npm install @azure/msal-node
    ```

2.  **Copy Client Library:**
    Ensure `src/lib/fabric-xmla-client.ts` is present.

3.  **Verify Tabular Editor:**
    Ensure `C:\TabularEditor\TabularEditor.exe` exists on the host server/machine.

4.  **Configure Env:**
    Add the `FABRIC_*` credentials to `.env.local` (see below).

5.  **Test:**
    Run `npx tsx scripts/verify-xmla.ts` to confirm XMLA access.

### 5. Validated Configuration (BookingZone)
*   **Workspace:** `BZ Report Customer Embed Workspace`
*   **Dataset:** `Business Intelligence Reporting 1.0` (ID: `a2bc7733-838a-42a5-982d-817a994b3038`)
*   **Service Principal:** `6c7b5ec4-b07b-4609-b7e9-d4d31b5d4490`

### 6. Why This is Robust
This approach decouples the application from the "black box" of third-party MCP tools. By owning the `FabricXMLAClient` code, you have full control over timeouts, error handling, and authentication methods. It turns a flaky dependency into a solid, deterministic code module.

