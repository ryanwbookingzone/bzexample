# ⚡ QUICK START GUIDE
## Enhanced DashBot - AI-Controlled Power BI Dashboard Creation

**Created:** November 26, 2025  
**Time to First Dashboard:** 5 minutes!

---

## 🚀 **QUICK START (3 Steps):**

### **Step 1: Install Dependencies** (2 minutes)

```bash
# Open PowerShell in bookingzone folder
cd C:\Users\ryanw\Downloads\bookingzone

# Install Python packages
pip install -r requirements.txt
```

---

### **Step 2: Open Power BI Desktop** (1 minute)

1. Launch **Power BI Desktop**
2. Either:
   - Open existing report, OR
   - Create new report and load data (Entertainment_Demo_Data.csv)

**That's it!** Leave Power BI open in the background.

---

### **Step 3: Run Enhanced DashBot** (2 minutes)

```bash
# Run the bot!
python enhanced_dashbot.py
```

**The bot will:**
1. 🔍 Find your Power BI window
2. 📸 Take screenshot
3. 🤖 Get critique from 3 AI models (Claude, Gemini, Grok)
4. 🎨 Suggest improvements
5. 🔄 Iterate until 9.5/10 quality
6. 💾 Save final dashboard

---

## 🎯 **USAGE EXAMPLES:**

### **Example 1: Default Mode (Recommended)**

```python
from enhanced_dashbot import EnhancedDashBot

# Use latest models (Sonnet 4.5, Gemini 3, Grok)
bot = EnhancedDashBot()

# Create dashboard from natural language
bot.create_dashboard(
    prompt="Create Q4 revenue dashboard with Apple Keynote aesthetic"
)
```

**Cost:** $0.45  
**Time:** 3-5 minutes  
**Quality:** ⭐⭐⭐⭐⭐

---

### **Example 2: OPUS MODE (Maximum Quality)**

```python
from enhanced_dashbot import EnhancedDashBot

# Use Opus 4.5 for most powerful critique!
bot = EnhancedDashBot(use_opus=True)

# Create executive dashboard
bot.create_dashboard(
    prompt="Create executive board presentation dashboard - magazine quality"
)
```

**Cost:** $2.00  
**Time:** 5-8 minutes  
**Quality:** ⭐⭐⭐⭐⭐ **(MAXIMUM)**

---

### **Example 3: FREE MODE (Zero Cost)**

```python
from enhanced_dashbot import EnhancedDashBot

# Use only FREE models (Gemini 3 + Grok)
bot = EnhancedDashBot(use_models=['gemini', 'grok'])

# Create dashboard for free!
bot.create_dashboard(
    prompt="Create sales performance dashboard"
)
```

**Cost:** $0.00 (FREE!)  
**Time:** 2-4 minutes  
**Quality:** ⭐⭐⭐⭐

---

## 📊 **MODEL SELECTION GUIDE:**

```
Need maximum quality? → use_opus=True (Opus 4.5)
Need good balance? → Default (Sonnet 4.5)
Need free? → use_models=['gemini', 'grok']
Need fast? → use_models=['claude'] (single model)
```

---

## 🎨 **PROMPTS THAT WORK:**

### **Great Prompts:**

✅ "Create Q4 revenue dashboard with Apple Keynote aesthetic"  
✅ "Build executive board presentation - magazine quality"  
✅ "Make sales performance dashboard with gradient backgrounds"  
✅ "Design customer analytics dashboard - minimal and clean"  
✅ "Create financial analysis dashboard with professional color scheme"

### **What Makes a Good Prompt:**

1. **Context:** What type of dashboard? (revenue, sales, analytics)
2. **Style:** What aesthetic? (Apple, magazine, minimal, professional)
3. **Audience:** Who's it for? (executive, board, analyst)

---

## 🔧 **TROUBLESHOOTING:**

### **Error: "Power BI Desktop not found"**

**Solution:**
1. Make sure Power BI Desktop is running
2. Make sure a report is open (not just splash screen)
3. Try clicking on Power BI window to make it active

---

### **Error: "API key invalid"**

**Solution:**
1. Check `config/api_keys.py` has correct keys
2. Verify keys are not expired
3. Check no extra spaces or quotes

---

### **Error: "Module not found"**

**Solution:**
```bash
# Reinstall dependencies
pip install -r requirements.txt --upgrade
```

---

## 📁 **FILES CREATED:**

After running, you'll see:

```
bookingzone/
├── iteration_01.png          # Screenshot of iteration 1
├── iteration_02.png          # Screenshot of iteration 2
├── ...
├── iteration_10.png          # Final dashboard (if needed all 10)
└── dashboard_creation_summary.json  # Detailed metrics
```

---

## 📈 **WHAT TO EXPECT:**

### **Iteration 1:**
```
📸 Capturing canvas...
🔵 Getting Claude's critique...
🟢 Getting Gemini's critique...
🟠 Getting Grok's critique...

Claude: 6.0/10
Gemini: 6.5/10
Grok: 6.0/10

Average: 6.2/10

🧠 Synthesizing...
📋 Improvements:
1. Increase card title from 24pt to 48pt
2. Add gradient background #43e97b→#38f9d7
3. Increase padding from 12px to 24px
```

### **Iteration 5:**
```
📸 Capturing canvas...
[AI critiques...]

Claude: 9.0/10
Gemini: 9.5/10
Grok: 9.0/10

Average: 9.2/10

Almost there!
```

### **Iteration 7:**
```
📸 Capturing canvas...
[AI critiques...]

Claude: 9.5/10
Gemini: 9.8/10
Grok: 9.5/10

Average: 9.6/10

🎉 TARGET ACHIEVED!
✅ Dashboard is production-ready!
```

---

## 💡 **PRO TIPS:**

### **1. Start with Good Data**
The bot works best when your Power BI report already has:
- ✅ Data loaded
- ✅ Basic visuals created (even if ugly!)
- ✅ Correct metrics

Then the bot just makes it beautiful!

### **2. Use Natural Language**
Don't say: "Set card font to 48pt, apply gradient"  
Do say: "Make this look like an Apple Keynote presentation"

### **3. Let It Iterate**
Don't stop at iteration 3! Let it go to 7-10 iterations for best results.

### **4. Mix Models**
Using all 3 models gives you 3 expert opinions = better results!

### **5. Save Iterations**
Keep the iteration screenshots - great for showing design progression!

---

## 🎯 **BEFORE VS AFTER:**

### **BEFORE (Typical Power BI Default):**
```
┌────────────────────┐
│ Revenue            │
│ $1,234,567         │
└────────────────────┘

- 24pt font (too small)
- Flat colors (boring)
- Default blue (generic)
- Cramped layout
```

### **AFTER (Enhanced DashBot - 10 iterations):**
```
╔═══════════════════════════════════╗
║                                   ║
║          REVENUE                  ║
║                                   ║
║      $1,234,567                   ║
║                                   ║
║  ▲ 23% vs Last Quarter            ║
║                                   ║
╚═══════════════════════════════════╝

- 72pt font (readable from 12 feet)
- Gradient background (#FF6B6B→#FF8E53)
- Performance red (meaningful color)
- Golden ratio spacing (24px padding)
- Subtle shadow (depth)
- Trend indicator (context)
```

---

## 📊 **METRICS YOU'LL SEE:**

After completion, check `dashboard_creation_summary.json`:

```json
{
  "prompt": "Create Q4 revenue dashboard...",
  "final_score": 9.6,
  "iterations": 7,
  "total_cost": 3.15,
  "models_used": ["claude", "gemini", "grok"],
  "history": [
    {
      "iteration": 1,
      "score": 6.2,
      "improvements": ["..."]
    },
    ...
  ]
}
```

---

## 🚀 **NEXT STEPS:**

1. **Run the demo:** `python enhanced_dashbot.py`
2. **Try different prompts:** Experiment with styles
3. **Try OPUS MODE:** `use_opus=True` for maximum quality
4. **Try FREE MODE:** `use_models=['gemini', 'grok']` for $0 cost
5. **Customize:** Edit `enhanced_dashbot.py` to add your own design rules

---

## 🎉 **YOU'RE READY!**

**You now have:**
- ✅ Latest AI models (Sonnet 4.5, Opus 4.5, Gemini 3, Grok)
- ✅ Multi-model critique (3-4 expert opinions!)
- ✅ Computer vision UI control
- ✅ Iterative refinement (until 9.5/10)
- ✅ Cost optimization ($0-$2 per dashboard)

**Just run:**
```bash
python enhanced_dashbot.py
```

**And watch the magic happen!** ✨

---

**Last Updated:** November 26, 2025  
**Status:** PRODUCTION READY 🚀

