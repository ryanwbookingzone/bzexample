param(
    [string]$appName
)

# Basic mapping or search
if ($appName -match "calc") { cmd /c calc }
elseif ($appName -match "notepad") { notepad }
elseif ($appName -match "explorer") { explorer }
elseif ($appName -match "edge") { start msedge }
else { 
    # Try generic start
    start $appName
}

