# Quick Auth for v43
Write-Host "🔐 Quick Setup for v43" -ForegroundColor Cyan
Write-Host ""

# Load environment variables from .env.local
if (Test-Path ".env.local") {
    Write-Host "📋 Loading credentials from .env.local..." -ForegroundColor Yellow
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
    Write-Host "✅ Found credentials in .env.local" -ForegroundColor Green
    Write-Host ""
    Write-Host "Getting Azure AD token..." -ForegroundColor Yellow
    
    # Get token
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
    $headers = @{ "Authorization" = "Bearer $token" }
    $workspaces = Invoke-RestMethod -Uri "https://api.powerbi.com/v1.0/myorg/groups" -Headers $headers
    $workspace = $workspaces.value | Where-Object { $_.name -eq "BZ Report Customer Embed Workspace" } | Select-Object -First 1
    
    if ($workspace) {
        $workspaceId = $workspace.id
        Write-Host "✅ Workspace found: $($workspace.name)" -ForegroundColor Green
        
        # Get dataset
        $datasets = Invoke-RestMethod -Uri "https://api.powerbi.com/v1.0/myorg/groups/$workspaceId/datasets" -Headers $headers
        $dataset = $datasets.value | Where-Object { $_.name -eq "Business Intelligence Reporting 1.0" } | Select-Object -First 1
        
        if ($dataset) {
            $datasetId = $dataset.id
            Write-Host "✅ Dataset found: $($dataset.name)" -ForegroundColor Green
            Write-Host ""
            
            # Build URL
            $tokenEncoded = [uri]::EscapeDataString($token)
            $url = "http://localhost:3556/tools/report-v43-mcp-server.html?token=$tokenEncoded&datasetId=$datasetId&workspaceId=$workspaceId&tokenType=0"
            
            Write-Host "🚀 Launching v43..." -ForegroundColor Green
            Start-Process "chrome" $url
            
            Write-Host ""
            Write-Host "✅ Browser opened with authentication!" -ForegroundColor Green
            Write-Host "🎯 Click the Create Report button to start" -ForegroundColor Cyan
            
        } else {
            Write-Host "❌ Dataset not found" -ForegroundColor Red
        }
    } else {
        Write-Host "❌ Workspace not found" -ForegroundColor Red
    }
} else {
    Write-Host "❌ Credentials not found in .env.local" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please enter manually:" -ForegroundColor Yellow
    $token = Read-Host "Power BI Token"
    $datasetId = Read-Host "Dataset ID"
    $workspaceId = Read-Host "Workspace ID"
    
    $tokenEncoded = [uri]::EscapeDataString($token)
    $url = "http://localhost:3556/tools/report-v43-mcp-server.html?token=$tokenEncoded&datasetId=$datasetId&workspaceId=$workspaceId&tokenType=0"
    
    Write-Host "🚀 Launching..." -ForegroundColor Green
    Start-Process "chrome" $url
}





