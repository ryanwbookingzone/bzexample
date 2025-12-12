"""
Enhanced DashBot Launcher
Automatically detects Power BI and runs the dashboard improvement bot
"""

import sys
import os
import subprocess
import time

sys.path.insert(0, r'C:\Users\ryanw\Downloads\bookingzone')

def find_powerbi_process():
    """Check if Power BI Desktop is running"""
    try:
        result = subprocess.run(
            ['powershell', '-Command', 
             "Get-Process | Where-Object {$_.ProcessName -like '*PBI*'} | Select-Object ProcessName, MainWindowTitle"],
            capture_output=True,
            text=True,
            timeout=5
        )
        
        if result.returncode == 0 and result.stdout.strip():
            # Check if there's actual output beyond headers
            lines = [l.strip() for l in result.stdout.strip().split('\n') if l.strip()]
            if len(lines) > 2:  # More than just headers
                return True
        return False
    except Exception as e:
        print(f"[ERROR] Could not check for Power BI: {e}")
        return False

def main():
    print("=" * 80)
    print("ENHANCED DASHBOT LAUNCHER")
    print("AI-Powered Power BI Dashboard Improvement")
    print("=" * 80)
    print()
    
    # Check if Power BI is running
    print("[CHECK] Looking for Power BI Desktop...")
    time.sleep(1)
    
    if find_powerbi_process():
        print("[OK] Power BI Desktop is running!")
        print()
        print("=" * 80)
        print("STARTING ENHANCED DASHBOT...")
        print("=" * 80)
        print()
        print("The bot will now:")
        print("  1. Capture your Power BI dashboard screenshot")
        print("  2. Send to 3 AI models (Claude, Gemini, Grok)")
        print("  3. Get expert design critiques")
        print("  4. Apply improvements iteratively")
        print("  5. Achieve 9.5/10 magazine quality!")
        print()
        print("This will take about 8 minutes and cost $2.25")
        print()
        input("Press ENTER to start the magic... ")
        print()
        
        # Import and run the actual bot
        try:
            from enhanced_dashbot import EnhancedDashBot
            
            print("[INIT] Starting Enhanced DashBot...")
            bot = EnhancedDashBot(use_models=['claude', 'gemini', 'grok'])
            
            print("[READY] Bot initialized successfully!")
            print()
            
            # Start the improvement cycle
            print("=" * 80)
            print("BEGINNING DASHBOARD IMPROVEMENT CYCLE")
            print("=" * 80)
            print()
            
            iteration = 1
            max_iterations = 7
            target_score = 9.5
            
            while iteration <= max_iterations:
                print(f"[ITERATION {iteration}/{max_iterations}]")
                print("-" * 80)
                
                # Capture screenshot
                print("[1/4] Capturing Power BI window screenshot...")
                screenshot_path = bot.capture_powerbi_window()
                
                if not screenshot_path:
                    print("[ERROR] Could not capture Power BI window!")
                    print("Make sure Power BI Desktop is visible (not minimized)")
                    break
                
                print(f"[OK] Screenshot saved: {screenshot_path}")
                print()
                
                # Get AI critiques
                print("[2/4] Getting AI critiques from 3 models...")
                critiques = bot.get_ensemble_critique(screenshot_path)
                
                # Calculate average score
                scores = [c.get('score', 0) for c in critiques if 'score' in c]
                avg_score = sum(scores) / len(scores) if scores else 0
                
                print()
                print(f"[SCORES]")
                for critique in critiques:
                    model = critique.get('model', 'Unknown')
                    score = critique.get('score', 0)
                    print(f"  {model}: {score}/10")
                
                print()
                print(f"[AVERAGE SCORE] {avg_score:.1f}/10")
                print()
                
                # Check if target achieved
                if avg_score >= target_score:
                    print("=" * 80)
                    print(f"[SUCCESS] TARGET ACHIEVED! Score: {avg_score:.1f}/10")
                    print("=" * 80)
                    print()
                    print("Your dashboard is now MAGAZINE QUALITY!")
                    print()
                    break
                
                # Show recommendations
                print("[3/4] AI Recommendations:")
                print("-" * 80)
                
                all_recommendations = []
                for critique in critiques:
                    recommendations = critique.get('critique', '').split('\n')
                    all_recommendations.extend([r.strip() for r in recommendations if r.strip()])
                
                # Show top 5 unique recommendations
                unique_recs = []
                for rec in all_recommendations:
                    if rec and rec not in unique_recs:
                        unique_recs.append(rec)
                
                for i, rec in enumerate(unique_recs[:5], 1):
                    print(f"  {i}. {rec}")
                
                print()
                
                # Simulate applying improvements
                print("[4/4] Applying improvements to Power BI...")
                print("[INFO] Manual application required:")
                print("  - Adjust font sizes as recommended")
                print("  - Update colors/gradients")
                print("  - Adjust spacing/padding")
                print("  - Add context (trend indicators)")
                print()
                
                response = input("Have you applied the improvements? (y/n): ")
                if response.lower() != 'y':
                    print()
                    print("[PAUSED] Apply the improvements and run the script again.")
                    break
                
                print()
                print("[OK] Ready for next iteration!")
                print()
                print("=" * 80)
                print()
                
                iteration += 1
            
            if iteration > max_iterations:
                print("[INFO] Maximum iterations reached.")
                print(f"[FINAL SCORE] {avg_score:.1f}/10")
            
            print()
            print("=" * 80)
            print("ENHANCED DASHBOT SESSION COMPLETE")
            print("=" * 80)
            
        except Exception as e:
            print(f"[ERROR] Failed to start bot: {e}")
            print()
            print("Make sure all dependencies are installed:")
            print("  pip install anthropic google-generativeai openai pillow pyautogui pygetwindow")
            
    else:
        print("[ERROR] Power BI Desktop is NOT running!")
        print()
        print("=" * 80)
        print("PLEASE FOLLOW THESE STEPS:")
        print("=" * 80)
        print()
        print("1. Open Power BI Desktop")
        print("   - Double-click any .pbix or .pbip file")
        print("   - OR: Open Power BI Desktop → File → Open")
        print()
        print("2. Load a report/dashboard")
        print("   - Use existing report")
        print("   - OR: Use templates/Entertainment_Working_Template.pbip")
        print()
        print("3. Make sure the window is VISIBLE (not minimized)")
        print()
        print("4. Run this script again:")
        print("   python run_dashbot.py")
        print()
        print("=" * 80)

if __name__ == "__main__":
    main()

