# Launch v43 with Power BI Authentication
Write-Host "🔐 v43 - Getting Power BI Authentication..." -ForegroundColor Cyan
Write-Host ""

# Check if we have cached credentials
$cacheFile = "$env:TEMP\powerbi-v43-cache.json"

if (Test-Path $cacheFile) {
    Write-Host "📋 Found cached credentials..." -ForegroundColor Yellow
    $cached = Get-Content $cacheFile | ConvertFrom-Json
    
    Write-Host "Would you like to use cached credentials? (Y/N)" -ForegroundColor Yellow
    $useCache = Read-Host
    
    if ($useCache -eq "Y" -or $useCache -eq "y") {
        $token = $cached.token
        $datasetId = $cached.datasetId
        $workspaceId = $cached.workspaceId
        Write-Host "✅ Using cached credentials" -ForegroundColor Green
    }
}

if (-not $token) {
    Write-Host "🔑 Power BI Authentication Required" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please provide the following:" -ForegroundColor White
    Write-Host ""
    
    # Option 1: Use environment variables
    Write-Host "Option 1: Use Azure Service Principal (from .env file)" -ForegroundColor Cyan
    Write-Host "Option 2: Manual entry" -ForegroundColor Cyan
    Write-Host "Option 3: Interactive login (opens browser)" -ForegroundColor Cyan
    Write-Host ""
    
    $option = Read-Host "Choose option (1/2/3)"
    
    switch ($option) {
        "1" {
            Write-Host "Loading from environment..." -ForegroundColor Yellow
            # Load .env.local if exists
            if (Test-Path ".env.local") {
                Get-Content ".env.local" | ForEach-Object {
                    if ($_ -match "^([^=]+)=(.*)$") {
                        $key = $matches[1]
                        $value = $matches[2]
                        [Environment]::SetEnvironmentVariable($key, $value, "Process")
                    }
                }
            }
            
            $clientId = $env:FABRIC_CLIENT_ID
            $clientSecret = $env:FABRIC_CLIENT_SECRET
            $tenantId = $env:FABRIC_TENANT_ID
            
            if ($clientId -and $clientSecret -and $tenantId) {
                Write-Host "Getting token from Azure AD..." -ForegroundColor Yellow
                
                # Get token using client credentials
                $body = @{
                    client_id = $clientId
                    client_secret = $clientSecret
                    scope = "https://analysis.windows.net/powerbi/api/.default"
                    grant_type = "client_credentials"
                }
                
                $tokenResponse = Invoke-RestMethod -Method Post -Uri "https://login.microsoftonline.com/$tenantId/oauth2/v2.0/token" -Body $body
                $token = $tokenResponse.access_token
                
                Write-Host "✅ Token acquired!" -ForegroundColor Green
                
                # Get workspace
                $workspaceName = $env:FABRIC_WORKSPACE_NAME
                if (-not $workspaceName) {
                    $workspaceName = Read-Host "Enter workspace name (default: BZ Report Customer Embed Workspace)"
                    if (-not $workspaceName) { $workspaceName = "BZ Report Customer Embed Workspace" }
                }
                
                $headers = @{
                    "Authorization" = "Bearer $token"
                }
                
                Write-Host "Getting workspaces..." -ForegroundColor Yellow
                $workspaces = Invoke-RestMethod -Uri "https://api.powerbi.com/v1.0/myorg/groups" -Headers $headers
                $workspace = $workspaces.value | Where-Object { $_.name -eq $workspaceName } | Select-Object -First 1
                
                if ($workspace) {
                    $workspaceId = $workspace.id
                    Write-Host "✅ Workspace: $($workspace.name)" -ForegroundColor Green
                    
                    # Get dataset
                    Write-Host "Getting datasets..." -ForegroundColor Yellow
                    $datasets = Invoke-RestMethod -Uri "https://api.powerbi.com/v1.0/myorg/groups/$workspaceId/datasets" -Headers $headers
                    $dataset = $datasets.value | Where-Object { $_.name -eq "Business Intelligence Reporting 1.0" } | Select-Object -First 1
                    
                    if ($dataset) {
                        $datasetId = $dataset.id
                        Write-Host "✅ Dataset: $($dataset.name)" -ForegroundColor Green
                    } else {
                        Write-Host "❌ Dataset not found" -ForegroundColor Red
                        exit
                    }
                } else {
                    Write-Host "❌ Workspace not found" -ForegroundColor Red
                    exit
                }
            } else {
                Write-Host "❌ Missing environment variables" -ForegroundColor Red
                Write-Host "Please set FABRIC_CLIENT_ID, FABRIC_CLIENT_SECRET, FABRIC_TENANT_ID" -ForegroundColor Yellow
                exit
            }
        }
        "2" {
            Write-Host ""
            $token = Read-Host "Enter your Power BI access token"
            $datasetId = Read-Host "Enter dataset ID"
            $workspaceId = Read-Host "Enter workspace ID"
        }
        "3" {
            Write-Host ""
            Write-Host "Opening Power BI for interactive authentication..." -ForegroundColor Yellow
            Write-Host "Please sign in and copy the parameters from the URL" -ForegroundColor Yellow
            Write-Host ""
            
            # Open Power BI embed playground
            Start-Process "https://microsoft.github.io/PowerBI-JavaScript/demo/v2-demo/index.html"
            
            Write-Host "After signing in, paste the token here:" -ForegroundColor Cyan
            $token = Read-Host
            Write-Host "Paste the dataset ID:" -ForegroundColor Cyan
            $datasetId = Read-Host
            Write-Host "Paste the workspace ID:" -ForegroundColor Cyan
            $workspaceId = Read-Host
        }
    }
    
    # Cache credentials
    $cacheData = @{
        token = $token
        datasetId = $datasetId
        workspaceId = $workspaceId
        timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    }
    $cacheData | ConvertTo-Json | Set-Content $cacheFile
    Write-Host "✅ Credentials cached" -ForegroundColor Green
}

Write-Host ""
Write-Host "🚀 Launching v43 with authentication..." -ForegroundColor Green
Write-Host ""

# Build URL with parameters
$url = "http://localhost:3556/tools/report-v43-mcp-server.html?token=$([uri]::EscapeDataString($token))&datasetId=$datasetId&workspaceId=$workspaceId&tokenType=0"

Write-Host "Opening browser..." -ForegroundColor Yellow
Start-Process "chrome" $url

Write-Host ""
Write-Host "✅ v43 launched with authentication!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 The browser should now show the authenticated page" -ForegroundColor Cyan
Write-Host "🎯 Click 'Create Report (MCP + SDK)' to start" -ForegroundColor Cyan
Write-Host ""





