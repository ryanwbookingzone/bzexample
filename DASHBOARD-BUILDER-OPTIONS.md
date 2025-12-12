# 🎯 3 Ways to Build Power BI Dashboards Automatically

You asked: **"Can you use Playwright or Electron.js or some browser MCP with Gemini/Claude vision and other AI to make the dashboards?"**

**Answer: YES!** Here are 3 approaches, ranked from simplest to most powerful:

---

## 🥉 Option 1: Power BI Copilot (Manual but AI-Assisted)

**What it is:** Use Power BI's built-in AI to create visuals with natural language commands.

**How to use:**
1. Open your report in Power BI Service (Edit mode)
2. Open the Copilot panel (✨ icon)
3. Paste commands from `COPILOT-COMMANDS-READY-TO-PASTE.md`
4. Watch Copilot create visuals for you!

**Pros:**
- ✅ No coding required
- ✅ Works instantly
- ✅ 100+ ready-to-paste commands provided

**Cons:**
- ❌ Manual (copy/paste each command)
- ❌ Not fully automated

**Files:**
- `COPILOT-COMMANDS-READY-TO-PASTE.md` - 100+ commands
- `POWERBI_COPILOT_ULTIMATE_PROMPT.md` - Full dashboard spec

---

## 🥈 Option 2: Playwright + Claude Vision (Browser Automation)

**What it is:** Use Playwright to control Power BI like a human, with Claude Vision analyzing the screen to intelligently click and create visuals.

**How it works:**
1. Playwright launches browser → Opens Power BI report in edit mode
2. Takes screenshot → Sends to Claude Vision
3. Claude analyzes: "Click the bar chart icon at (x, y), drag Revenue field to Values"
4. Playwright executes → Visual created!
5. Repeat for all visuals

**Setup:**
```bash
npm install playwright @anthropic-ai/sdk
npx playwright install chromium
echo "ANTHROPIC_API_KEY=your-key" >> .env
```

**Run:**
```bash
npx tsx scripts/ai-dashboard-builder.ts
```

**Pros:**
- ✅ Fully automated
- ✅ Can handle any Power BI interface
- ✅ AI adapts to UI changes
- ✅ Watch it work in real-time!

**Cons:**
- ❌ Requires Anthropic API key ($)
- ❌ Slower (needs to analyze screen each time)
- ❌ Browser must stay open

**Files:**
- `scripts/ai-dashboard-builder.ts` - Main automation script

---

## 🥇 Option 3: Power BI Modeling MCP Server (TMDL Generation)

**What it is:** Use the Power BI Modeling MCP Server (already configured in your project!) to generate TMDL files that define complete reports with visuals.

**How it works:**
1. Define dashboard in JSON (pages, visuals, positions, data bindings)
2. Generate TMDL (Power BI Report Definition Language)
3. Import TMDL → Instant dashboard with all visuals!

**Setup:**
```bash
# Already configured in cursor_project_settings.json!
# Just run:
npx tsx scripts/mcp-dashboard-builder.ts
```

**Pros:**
- ✅ **FASTEST** - Generates in seconds
- ✅ Version controllable (TMDL is text files)
- ✅ No API keys needed
- ✅ Supports ALL visual types
- ✅ Works with Power BI Desktop
- ✅ **RECOMMENDED APPROACH** ⭐

**Cons:**
- ❌ Requires understanding TMDL format
- ❌ Need to manually import to Power BI Service

**Files:**
- `scripts/mcp-dashboard-builder.ts` - TMDL generator
- `temp/*.tmdl` - Generated report definitions

---

## 📊 What Each Script Generates

### Option 2 (Playwright):
- Opens Power BI in browser
- Creates visuals by simulating clicks
- Uses Claude Vision to navigate UI
- **Output:** Live report in Power BI Service

### Option 3 (MCP/TMDL):
- Generates `.tmdl` text files
- Defines 2 pages with 10+ visuals:
  - **Executive Summary:** KPI cards, bar chart, line chart, pie chart, table
  - **Operational Metrics:** Gauge, column chart, matrix
- **Output:** TMDL files in `temp/` folder

---

## 🚀 Quick Start

### Want to try Option 3 (MCP/TMDL)? ⭐

```bash
# Generate the dashboard TMDL
npx tsx scripts/mcp-dashboard-builder.ts

# Output will be in temp/*.tmdl
# Then:
# 1. Copy TMDL to your .Report/definition folder
# 2. Open in Power BI Desktop
# 3. Profit! 🎉
```

### Want to try Option 2 (Playwright)?

```bash
# Install dependencies
npm install playwright @anthropic-ai/sdk
npx playwright install chromium

# Add your Anthropic API key to .env
echo "ANTHROPIC_API_KEY=sk-ant-..." >> .env

# Run the AI automation
npx tsx scripts/ai-dashboard-builder.ts

# Browser will open and you'll watch the magic happen! 🤖
```

---

## 💡 Recommendation

**Use Option 3 (MCP/TMDL)** for:
- Production dashboards
- Version control
- Fast iteration
- Team collaboration

**Use Option 2 (Playwright)** for:
- One-off demos
- Complex UI interactions
- When you want to watch AI work
- Testing UI flows

**Use Option 1 (Copilot)** for:
- Quick manual creation
- Learning Power BI
- When you don't want to code

---

## 🎓 Learn More

- **TMDL Format:** [Microsoft Docs - TMDL](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-tmdl)
- **Power BI MCP Server:** See `cursor_project_settings.json` for config
- **Claude Vision API:** [Anthropic Docs](https://docs.anthropic.com/claude/docs/vision)
- **Playwright:** [playwright.dev](https://playwright.dev)

---

## ❓ Need Help?

1. **TMDL not working?** Check the Power BI Modeling MCP Server is running
2. **Playwright crashing?** Make sure Chromium is installed: `npx playwright install chromium`
3. **Claude not responding?** Check your `ANTHROPIC_API_KEY` in `.env`

---

**🎉 You now have 3 ways to build dashboards automatically!**

Choose the one that fits your workflow best. I recommend starting with **Option 3 (MCP/TMDL)** as it's the fastest and most reliable.

