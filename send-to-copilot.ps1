# Send prompt to clipboard for Copilot
param(
    [string]$Prompt
)

# Set clipboard
Set-Clipboard -Value $Prompt
Write-Host "✅ Prompt copied to clipboard. Now pasting..."

