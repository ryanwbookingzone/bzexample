"""
Enhanced DashBot - Auto Run (No Prompts)
Automatically captures and improves Power BI dashboards
"""

import sys
sys.path.insert(0, r'C:\Users\ryanw\Downloads\bookingzone')

from enhanced_dashbot import EnhancedDashBot
import os

def main():
    print("=" * 80)
    print("ENHANCED DASHBOT - AUTOMATIC MODE")
    print("AI-Powered Power BI Dashboard Improvement")
    print("=" * 80)
    print()
    
    print("[INIT] Starting Enhanced DashBot...")
    bot = EnhancedDashBot(use_models=['claude', 'gemini', 'grok'])
    print("[OK] Bot initialized with 3 AI models!")
    print()
    
    print("=" * 80)
    print("ITERATION 1 - INITIAL ANALYSIS")
    print("=" * 80)
    print()
    
    # Capture Power BI window
    print("[1/3] Capturing Power BI window...")
    try:
        # Find Power BI window
        window = bot.find_powerbi_window()
        if not window:
            print("[ERROR] Could not find Power BI window!")
            return
        
        # Capture screenshot
        screenshot_path = "iteration_1_capture.png"
        image = bot.capture_canvas(save_path=screenshot_path)
        
        if not image:
            screenshot_path = None
        
        if screenshot_path and os.path.exists(screenshot_path):
            print(f"[OK] Screenshot captured: {screenshot_path}")
            print()
            
            # Get AI critiques
            print("[2/3] Sending to AI models for analysis...")
            print("  - Claude Sonnet 4.5: Analyzing typography & hierarchy...")
            print("  - Gemini 2.0 Flash: Analyzing color & spacing...")
            print("  - Grok 2 Vision: Analyzing polish & refinement...")
            print()
            
            critiques = bot.get_ensemble_critique(screenshot_path)
            
            # Display results
            print("[3/3] AI Analysis Complete!")
            print()
            print("=" * 80)
            print("AI CRITIQUES & SCORES")
            print("=" * 80)
            print()
            
            total_score = 0
            for critique in critiques:
                model = critique.get('model', 'Unknown')
                score = critique.get('score', 0)
                analysis = critique.get('critique', 'No analysis provided')
                cost = critique.get('cost', 0)
                
                print(f"[{model}]")
                print(f"Score: {score}/10")
                print(f"Cost: ${cost:.2f}")
                print()
                print("Critique:")
                # Print first 500 chars of critique
                if len(analysis) > 500:
                    print(f"{analysis[:500]}...")
                else:
                    print(analysis)
                print()
                print("-" * 80)
                print()
                
                total_score += score
            
            avg_score = total_score / len(critiques) if critiques else 0
            total_cost = sum(c.get('cost', 0) for c in critiques)
            
            print("=" * 80)
            print("SUMMARY")
            print("=" * 80)
            print()
            print(f"Average Score: {avg_score:.1f}/10")
            print(f"Total Cost: ${total_cost:.2f}")
            print()
            
            if avg_score >= 9.5:
                print("[SUCCESS] Your dashboard is already magazine quality!")
                print("No improvements needed!")
            elif avg_score >= 8.0:
                print("[GOOD] Your dashboard is professional quality.")
                print("Minor improvements recommended to reach 9.5/10.")
            elif avg_score >= 6.0:
                print("[MODERATE] Your dashboard needs improvements.")
                print("Follow AI recommendations to reach 9.5/10.")
            else:
                print("[NEEDS WORK] Your dashboard needs significant improvements.")
                print("Apply AI recommendations for major quality boost.")
            
            print()
            print("=" * 80)
            print("NEXT STEPS")
            print("=" * 80)
            print()
            print("To reach 9.5/10 magazine quality:")
            print()
            print("1. Review the AI critiques above")
            print("2. Apply recommended improvements in Power BI:")
            print("   - Format → Visual → Adjust fonts, colors, spacing")
            print("   - Add context (trend indicators, labels)")
            print("   - Improve visual hierarchy")
            print()
            print("3. Run this script again to measure progress:")
            print("   python run_dashbot_auto.py")
            print()
            print("4. Repeat until you achieve 9.5/10 score!")
            print()
            print("=" * 80)
            
        else:
            print("[ERROR] Could not capture Power BI window!")
            print()
            print("Troubleshooting:")
            print("  1. Make sure Power BI Desktop is VISIBLE (not minimized)")
            print("  2. Make sure a report is open with visuals")
            print("  3. Try maximizing the Power BI window")
            print()
            
    except Exception as e:
        print(f"[ERROR] Failed to run bot: {e}")
        import traceback
        traceback.print_exc()
        print()
        print("Please ensure all dependencies are installed:")
        print("  pip install anthropic google-generativeai openai pillow pyautogui pygetwindow")

if __name__ == "__main__":
    main()

