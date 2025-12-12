param(
    [string]$To,
    [string]$Subject,
    [string]$Body
)

try {
    # Create Outlook Application Object
    $outlook = New-Object -ComObject Outlook.Application
    $namespace = $outlook.GetNamespace("MAPI")
    
    # Create new mail item (0 = olMailItem)
    $mail = $outlook.CreateItem(0)
    
    $mail.Subject = $Subject
    $mail.Body = $Body
    $mail.To = $To
    
    # Display it first so the user can see/verify (safer than auto-sending)
    $mail.Display()
    
    # Uncomment to auto-send:
    # $mail.Send()
    
    Write-Output "Email drafted successfully."
} catch {
    Write-Error "Failed to automate Outlook. Ensure Outlook is installed and running. Error: $_"
    exit 1
}

