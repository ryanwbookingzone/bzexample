"""Quick script to check what windows are available"""
from pywinauto import Desktop
import sys

print("Checking for open windows...")
print("="*60)

try:
    desktop = Desktop(backend="uia")
    windows = desktop.windows()
    
    print(f"Found {len(windows)} windows:")
    print()
    
    for i, win in enumerate(windows[:20], 1):  # Show first 20
        try:
            title = win.window_text()
            if title:  # Only show windows with titles
                print(f"{i}. {title}")
                # Check if it's Power BI
                if "power" in title.lower() or "pbi" in title.lower():
                    print(f"   ^^^ THIS MIGHT BE POWER BI! ^^^")
        except:
            pass
    
    print()
    print("="*60)
    
    # Specifically look for Power BI
    print("\nSearching specifically for Power BI...")
    pbi_windows = [w for w in windows if "power" in w.window_text().lower()]
    
    if pbi_windows:
        print(f"✅ FOUND {len(pbi_windows)} Power BI window(s)!")
        for win in pbi_windows:
            print(f"   - {win.window_text()}")
    else:
        print("❌ No Power BI windows found")
        print("\nPossible reasons:")
        print("  1. Power BI Desktop is still loading")
        print("  2. Power BI Desktop didn't open")
        print("  3. Need to wait longer")
        
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)

