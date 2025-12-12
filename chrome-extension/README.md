# Power BI Dashboard Builder - Chrome Extension

## 🎯 Purpose
This Chrome extension bypasses iframe restrictions in Power BI Service to automate dashboard creation.

## ⚡ Features
- ✅ Access Data pane search (even in iframes)
- ✅ Expand tables programmatically
- ✅ Search for fields
- ✅ Drag fields to canvas
- ✅ Auto-create Line Chart with one click
- ✅ `all_frames: true` in manifest allows iframe access!

## 📦 Installation

### Step 1: Load Extension in Chrome
1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top right)
3. Click **Load unpacked**
4. Select the `chrome-extension` folder from this project

### Step 2: Navigate to Power BI
1. Go to https://app.powerbi.com
2. Open your report in edit mode
3. Click the extension icon in Chrome toolbar

### Step 3: Use the Extension
**Manual Controls:**
- **🔍 Click Data Pane Search** - Focuses the search box
- **📂 Expand Table** - Expands the specified table (default: bookingitems)
- **🔎 Search Field** - Searches for a field name
- **🎯 Drag Field to Canvas** - Drags the field to create a visual

**Auto Mode:**
- **📈 Create Line Chart (Auto)** - Automatically creates a Line Chart with `created_at` (axis) and `total_amount` (values)

## 🔧 How It Works

### Manifest Permissions
```json
"content_scripts": [
  {
    "matches": ["https://app.powerbi.com/*"],
    "js": ["content.js"],
    "run_at": "document_end",
    "all_frames": true  // ← KEY: Accesses ALL frames including iframes!
  }
]
```

### Bypassing Iframe Restrictions
1. **Content Script** runs with `all_frames: true`, allowing access to cross-origin iframes
2. **getAllFrames()** function iterates through all frames (main + iframes)
3. **Direct DOM access** to Data pane elements that browser automation can't reach
4. **Event simulation** (click, drag, drop) works across iframe boundaries

## 📸 Screenshots
Screenshots are automatically saved when actions are performed (check browser console for paths).

## 🐛 Debugging
1. Open Chrome DevTools (F12)
2. Check Console for extension logs
3. Look for messages starting with 🚀, ✅, or ❌

## 🎨 Customization
Edit `popup.html` and `popup.js` to add more visual types or field combinations!

## 🚀 Next Steps
After the extension creates the visuals, you can:
1. Adjust visual properties in the Visualizations pane
2. Add filters
3. Format colors, labels, etc.
4. Save the report

## ⚠️ Important Notes
- Make sure you're on a Power BI **report edit** page (not just viewing)
- The extension requires the report to be fully loaded before automation
- If automation fails, try clicking manually once, then retry
- Cross-origin iframe access requires the extension's special permissions

## 🎯 Future Enhancements
- [ ] Auto-detect available fields from semantic model
- [ ] Support for more visual types (Bar, Pie, Table, etc.)
- [ ] Visual positioning and sizing controls
- [ ] Bulk visual creation from JSON specs
- [ ] Integration with Power BI MCP Server for TMDL generation


