# COMPREHENSIVE PBIP FILE VALIDATOR
# Checks all Power BI Project files for schema errors

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "PBIP FILE VALIDATOR" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$errorCount = 0
$warningCount = 0
$filesChecked = 0

# Function to test JSON parsing
function Test-JsonFile {
    param([string]$FilePath, [string]$FileType)
    
    $filesChecked++
    Write-Host "[$filesChecked] Checking $FileType..." -ForegroundColor Yellow
    Write-Host "    File: $FilePath" -ForegroundColor Gray
    
    if (-not (Test-Path $FilePath)) {
        Write-Host "    [ERROR] File not found!" -ForegroundColor Red
        $script:errorCount++
        return $false
    }
    
    try {
        $content = Get-Content $FilePath -Raw
        $json = $content | ConvertFrom-Json -ErrorAction Stop
        Write-Host "    [OK] Valid JSON syntax" -ForegroundColor Green
        return $json
    }
    catch {
        Write-Host "    [ERROR] Invalid JSON: $($_.Exception.Message)" -ForegroundColor Red
        $script:errorCount++
        return $false
    }
}

# Function to check for invalid properties
function Test-InvalidProperties {
    param([object]$Json, [string[]]$InvalidProps, [string]$FileType)
    
    $found = @()
    foreach ($prop in $InvalidProps) {
        $path = $prop -split '\.'
        $current = $Json
        $valid = $true
        
        foreach ($segment in $path) {
            if ($current.PSObject.Properties.Name -contains $segment) {
                $current = $current.$segment
            }
            else {
                $valid = $false
                break
            }
        }
        
        if ($valid) {
            $found += $prop
        }
    }
    
    if ($found.Count -gt 0) {
        Write-Host "    [ERROR] Invalid properties found: $($found -join ', ')" -ForegroundColor Red
        $script:errorCount++
        return $false
    }
    
    Write-Host "    [OK] No known invalid properties" -ForegroundColor Green
    return $true
}

# Function to check required properties
function Test-RequiredProperties {
    param([object]$Json, [string[]]$RequiredProps, [string]$FileType)
    
    $missing = @()
    foreach ($prop in $RequiredProps) {
        $path = $prop -split '\.'
        $current = $Json
        $valid = $true
        
        foreach ($segment in $path) {
            if ($current.PSObject.Properties.Name -contains $segment) {
                $current = $current.$segment
            }
            else {
                $valid = $false
                break
            }
        }
        
        if (-not $valid) {
            $missing += $prop
        }
    }
    
    if ($missing.Count -gt 0) {
        Write-Host "    [ERROR] Missing required properties: $($missing -join ', ')" -ForegroundColor Red
        $script:errorCount++
        return $false
    }
    
    Write-Host "    [OK] All required properties present" -ForegroundColor Green
    return $true
}

Write-Host ""
Write-Host "=== PHASE 1: Main PBIP File ===" -ForegroundColor Cyan
Write-Host ""

$pbipPath = "Entertainment_Venue_Dashboard.pbip"
$pbip = Test-JsonFile -FilePath $pbipPath -FileType "PBIP Shortcut"

if ($pbip) {
    # Check for invalid properties in artifacts
    $invalidArtifactProps = @('artifacts.0.report.type', 'artifacts.1.semanticModel')
    Test-InvalidProperties -Json $pbip -InvalidProps $invalidArtifactProps -FileType "PBIP"
    
    # Check required properties
    $requiredPbipProps = @('$schema', 'version', 'artifacts')
    Test-RequiredProperties -Json $pbip -RequiredProps $requiredPbipProps -FileType "PBIP"
    
    # Check artifacts structure
    if ($pbip.artifacts.Count -gt 1) {
        Write-Host "    [WARNING] PBIP should only have ONE artifact (report), semantic model is auto-discovered" -ForegroundColor Yellow
        $script:warningCount++
    }
}

Write-Host ""
Write-Host "=== PHASE 2: Semantic Model Definition ===" -ForegroundColor Cyan
Write-Host ""

$pbismPath = "Entertainment_Venue_Dashboard.SemanticModel\definition.pbism"
$pbism = Test-JsonFile -FilePath $pbismPath -FileType "Semantic Model Definition (.pbism)"

if ($pbism) {
    # Check for invalid properties
    $invalidPbismProps = @(
        'settings.discourageImplicitMeasures',
        'settings.defaultPowerBIDataSourceVersion',
        'settings.qnaEnabled'
    )
    Test-InvalidProperties -Json $pbism -InvalidProps $invalidPbismProps -FileType "PBISM"
    
    # Check required properties
    $requiredPbismProps = @('$schema', 'version')
    Test-RequiredProperties -Json $pbism -RequiredProps $requiredPbismProps -FileType "PBISM"
}

Write-Host ""
Write-Host "=== PHASE 3: Report Definition ===" -ForegroundColor Cyan
Write-Host ""

$pbirPath = "Entertainment_Venue_Dashboard.Report\definition.pbir"
$pbir = Test-JsonFile -FilePath $pbirPath -FileType "Report Definition (.pbir)"

if ($pbir) {
    $requiredPbirProps = @('$schema', 'version', 'datasetReference')
    Test-RequiredProperties -Json $pbir -RequiredProps $requiredPbirProps -FileType "PBIR"
}

Write-Host ""
Write-Host "=== PHASE 4: Report Configuration ===" -ForegroundColor Cyan
Write-Host ""

$reportJsonPath = "Entertainment_Venue_Dashboard.Report\definition\report.json"
$reportJson = Test-JsonFile -FilePath $reportJsonPath -FileType "Report Configuration (report.json)"

if ($reportJson) {
    Write-Host "    [INFO] Theme applied: $($reportJson.theme.name)" -ForegroundColor Gray
    Write-Host "    [INFO] Pages defined: $($reportJson.pages.Count)" -ForegroundColor Gray
}

Write-Host ""
Write-Host "=== PHASE 5: Report Pages ===" -ForegroundColor Cyan
Write-Host ""

$pageFiles = @(
    "Entertainment_Venue_Dashboard.Report\definition\pages\ReportSection1.json",
    "Entertainment_Venue_Dashboard.Report\definition\pages\ReportSection2.json",
    "Entertainment_Venue_Dashboard.Report\definition\pages\ReportSection3.json"
)

foreach ($pageFile in $pageFiles) {
    $page = Test-JsonFile -FilePath $pageFile -FileType "Report Page"
    if ($page) {
        $visualCount = if ($page.visualContainers) { $page.visualContainers.Count } else { 0 }
        Write-Host "    [INFO] Page '$($page.displayName)' has $visualCount visuals" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "=== PHASE 6: TMDL Files ===" -ForegroundColor Cyan
Write-Host ""

$tmdlFiles = Get-ChildItem -Path "Entertainment_Venue_Dashboard.SemanticModel\definition" -Recurse -Filter "*.tmdl" -ErrorAction SilentlyContinue

if ($tmdlFiles) {
    Write-Host "    [OK] Found $($tmdlFiles.Count) TMDL files" -ForegroundColor Green
    foreach ($tmdlFile in $tmdlFiles) {
        Write-Host "        - $($tmdlFile.Name)" -ForegroundColor Gray
    }
}
else {
    Write-Host "    [WARNING] No TMDL files found! Semantic model will be empty" -ForegroundColor Yellow
    $script:warningCount++
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "VALIDATION COMPLETE" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Files Checked: $filesChecked" -ForegroundColor White
Write-Host "Errors Found:  $errorCount" -ForegroundColor $(if ($errorCount -eq 0) { "Green" } else { "Red" })
Write-Host "Warnings:      $warningCount" -ForegroundColor $(if ($warningCount -eq 0) { "Green" } else { "Yellow" })
Write-Host ""

if ($errorCount -eq 0 -and $warningCount -eq 0) {
    Write-Host "✓ ALL FILES VALID! Ready to open in Power BI Desktop" -ForegroundColor Green
    exit 0
}
elseif ($errorCount -eq 0) {
    Write-Host "✓ No errors, but $warningCount warning(s)" -ForegroundColor Yellow
    exit 0
}
else {
    Write-Host "✗ FAILED: $errorCount error(s) must be fixed" -ForegroundColor Red
    exit 1
}

