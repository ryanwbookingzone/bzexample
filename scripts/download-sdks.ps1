
$clientUrl = "https://cdn.jsdelivr.net/npm/powerbi-client@2.23.1/dist/powerbi.min.js"
$modelsUrl = "https://cdn.jsdelivr.net/npm/powerbi-models@1.13.0/dist/models.min.js"
$authUrl = "https://cdn.jsdelivr.net/npm/powerbi-report-authoring@1.1.3/dist/powerbi-report-authoring.min.js"

Invoke-WebRequest -Uri $clientUrl -OutFile "tools/powerbi.min.js"
Invoke-WebRequest -Uri $modelsUrl -OutFile "tools/powerbi-models.min.js"
Invoke-WebRequest -Uri $authUrl -OutFile "tools/powerbi-report-authoring.min.js"

Write-Host "Downloaded SDKs."

