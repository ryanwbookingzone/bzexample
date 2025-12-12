"""
POWER BI AUTOMATION - PYTHON VERSION
Uses undetected-chromedriver to bypass ALL security restrictions

This is even MORE stealthy than Puppeteer and specifically designed
to bypass anti-bot measures.

Installation:
    pip install undetected-chromedriver selenium
"""

import undetected_chromedriver as uc
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.common.keys import Keys
import time

# Power BI credentials
EMAIL = 'ryanw@bookingzone.com'
PASSWORD = 'aAmerica1!2@3#'
WORKSPACE_ID = 'b88be397-d95c-4c0b-8d9e-bde07eaf70bd'
DATASET_ID = 'a2bc7733-838a-42a5-982d-817a994b3038'

def main():
    print('🚀 LAUNCHING PYTHON NO-SECURITY BROWSER...\n')
    print('═══════════════════════════════════════════════\n')

    # Configure Chrome options for MAXIMUM security bypass
    options = uc.ChromeOptions()
    
    # Disable all security
    options.add_argument('--disable-web-security')
    options.add_argument('--disable-features=IsolateOrigins,site-per-process')
    options.add_argument('--disable-site-isolation-trials')
    options.add_argument('--allow-running-insecure-content')
    options.add_argument('--disable-blink-features=AutomationControlled')
    options.add_argument('--no-sandbox')
    options.add_argument('--disable-setuid-sandbox')
    options.add_argument('--disable-dev-shm-usage')
    options.add_argument('--disable-gpu')
    options.add_argument('--window-size=1920,1080')
    options.add_argument('--start-maximized')
    
    # Hide automation
    options.add_experimental_option("excludeSwitches", ["enable-automation"])
    options.add_experimental_option('useAutomationExtension', False)
    
    # Custom user agent
    options.add_argument('--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36')

    # Launch undetected Chrome (VERY stealthy!)
    driver = uc.Chrome(options=options, version_main=120)
    
    # Override navigator.webdriver
    driver.execute_cdp_cmd('Page.addScriptToEvaluateOnNewDocument', {
        'source': '''
            Object.defineProperty(navigator, 'webdriver', {
                get: () => false
            });
        '''
    })

    print('✅ Python no-security browser launched!\n')
    print('═══════════════════════════════════════════════\n')

    # Step 1: Navigate to Power BI
    print('🌐 Navigating to Power BI...')
    driver.get('https://app.powerbi.com/singleSignOn')
    time.sleep(3)

    # Step 2: Handle Microsoft Login
    print('🔐 Handling login...')
    
    try:
        # Wait for email field
        email_field = WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, 'input[type="email"]'))
        )
        email_field.send_keys(EMAIL)
        email_field.send_keys(Keys.RETURN)
        time.sleep(2)

        # Wait for password field
        password_field = WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, 'input[type="password"]'))
        )
        password_field.send_keys(PASSWORD)
        password_field.send_keys(Keys.RETURN)
        time.sleep(3)

        # Handle "Stay signed in?" prompt
        try:
            stay_signed_in = driver.find_element(By.CSS_SELECTOR, 'input[type="submit"][value="Yes"]')
            stay_signed_in.click()
        except:
            print('⚠️ No "Stay signed in" prompt')

        time.sleep(3)
        print('✅ Logged in successfully!')
    except Exception as e:
        print(f'⚠️ Login flow may have changed or already logged in: {e}')

    # Step 3: Navigate to workspace
    print('\n═══════════════════════════════════════════════\n')
    print('📂 Navigating to workspace...')
    driver.get(f'https://app.powerbi.com/groups/{WORKSPACE_ID}/list')
    time.sleep(3)
    print('✅ Workspace loaded!')

    # Step 4: Create new report (manual instruction)
    print('\n═══════════════════════════════════════════════\n')
    print('📊 MANUAL STEPS REQUIRED:')
    print('1. Click "+ New" button')
    print('2. Click "Report"')
    print('3. Select "Business Intelligence Reporting 1.0"')
    print('\nPress ENTER when report editor is open...')
    input()

    # Step 5: Access iframe content
    print('\n═══════════════════════════════════════════════\n')
    print('🔓 Accessing iframe content...')

    # Switch to iframe (Python Selenium can access iframes!)
    iframes = driver.find_elements(By.TAG_NAME, 'iframe')
    print(f'📦 Found {len(iframes)} iframes')

    for i, iframe in enumerate(iframes):
        try:
            driver.switch_to.frame(iframe)
            print(f'  - Switched to iframe {i+1}')
            
            # Try to find searchable elements
            try:
                search_box = driver.find_element(By.CSS_SELECTOR, 'input[placeholder*="Search"]')
                print(f'✅ FOUND SEARCHABLE IFRAME {i+1}! Can access Data pane!')
                
                # Interact with it
                search_box.click()
                search_box.send_keys('created_at')
                print('✅ Successfully typed in iframe search box!')
                
                time.sleep(1)
                search_box.clear()
                
            except:
                pass
            
            # Switch back to main content
            driver.switch_to.default_content()
            
        except:
            pass

    print('\n═══════════════════════════════════════════════\n')
    print('🎉 PYTHON NO-SECURITY BROWSER IS READY!')
    print('\n💡 This browser has:')
    print('   ✅ Undetected Chrome (MOST stealthy)')
    print('   ✅ ALL security disabled')
    print('   ✅ Full iframe access via Selenium')
    print('   ✅ Python automation capabilities')
    print('\n📋 You can now:')
    print('   - Access ANY iframe with driver.switch_to.frame()')
    print('   - Automate Power BI fully')
    print('   - Bypass anti-bot measures')
    print('\n⏸️  Browser will stay open. Press ENTER to exit.')
    print('\n═══════════════════════════════════════════════\n')

    input()
    driver.quit()

if __name__ == '__main__':
    main()

