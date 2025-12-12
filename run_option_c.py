"""Quick runner for Option C"""

import sys
sys.path.insert(0, r'C:\Users\ryanw\Downloads\bookingzone')

from option_c_complete import CompleteDashBot

print("\n" + "="*80)
print("RUNNING OPTION C: COMPLETE UIA + AI VISION".center(80))
print("="*80 + "\n")

print("[INFO] This will:")
print("  1. Find your open Power BI window")
print("  2. Create 4 KPI cards automatically")
print("  3. Create charts automatically")
print("  4. Apply professional theme")
print("  5. Use AI vision to improve design")
print("  6. Achieve 9+/10 quality score")
print("\n")

print("[READY] Starting in 5 seconds...")
print("[TIP] Make sure Power BI Desktop is open with a blank report!\n")

import time
time.sleep(5)

bot = CompleteDashBot()
success = bot.run()

if success:
    print("\n" + "="*80)
    print("[SUCCESS] OPTION C COMPLETE!".center(80))
    print("="*80 + "\n")
    print("[RESULT] Your dashboard has been created with AI-powered design!")
    print("[SCREENSHOTS] Check the screenshots/ folder to see the iterations")
    print("[QUALITY] Final score should be 9+/10")
    print("\n[CELEBRATE] You now have a magazine-quality dashboard! 🎉\n")
else:
    print("\n[ERROR] Option C encountered an issue. Check the output above.\n")





