param(
    [int]$x,
    [int]$y,
    [string]$action = "click"
)

Add-Type -AssemblyName System.Windows.Forms
[System.Windows.Forms.Cursor]::Position = New-Object System.Drawing.Point($x, $y)

if ($action -eq "click") {
    # simple left click simulation via user32.dll is harder in pure PS without C# inline
    # simplified: use WScript.Shell for keys, but mouse click needs pinvoke
    
    $code = @"
    [DllImport("user32.dll",CharSet=CharSet.Auto, CallingConvention=CallingConvention.StdCall)]
    public static extern void mouse_event(uint dwFlags, uint dx, uint dy, uint cButtons, uint dwExtraInfo);
"@
    $MOUSEEVENTF_LEFTDOWN = 0x02
    $MOUSEEVENTF_LEFTUP = 0x04
    
    $mouse = Add-Type -MemberDefinition $code -Name "MouseUtils" -Namespace Win32 -PassThru
    $mouse::mouse_event($MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
    $mouse::mouse_event($MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)
}

