@echo off
echo ========================================
echo   Power BI Automation - Chrome Setup
echo ========================================
echo.
echo Opening Chrome in automation mode...
echo.

start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222 --user-data-dir="%TEMP%\chrome-powerbi-automation"

echo.
echo Chrome opened!
echo.
echo NEXT STEPS:
echo 1. In the Chrome window that just opened, navigate to your Power BI report
echo 2. Go to: https://app.powerbi.com
echo 3. Log in if needed
echo 4. Open your report in EDIT mode
echo.
echo Then run: npx tsx scripts/browser-automation-final.ts
echo.
echo ========================================
pause

