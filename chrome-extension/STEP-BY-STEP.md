# 📋 Step-by-Step Installation & Usage Guide

## Part 1: Install Extension (2 minutes)

### Step 1: Open Chrome Extensions Page
1. Open **Google Chrome** browser
2. Type in address bar: `chrome://extensions/`
3. Press **Enter**
4. You should see the Extensions management page

### Step 2: Enable Developer Mode
1. Look at the **top right corner** of the page
2. Find the toggle switch labeled **"Developer mode"**
3. Click it to turn it **ON** (should turn blue)
4. ✅ Three new buttons will appear: "Load unpacked", "Pack extension", "Update"

### Step 3: Load the Extension
1. Click the **"Load unpacked"** button (top left)
2. A file browser will open
3. Navigate to: `C:\Users\ryanw\Downloads\bookingzone\chrome-extension`
4. Click **"Select Folder"**
5. ✅ Extension will appear in the list with a ⚡ icon!

### Step 4: Pin the Extension (Optional but Recommended)
1. Look at the **Chrome toolbar** (top right of browser)
2. Click the **puzzle piece icon** (🧩) - "Extensions" button
3. Find **"Power BI Dashboard Builder"** in the list
4. Click the **pin icon** next to it
5. ✅ Extension icon (⚡) now appears in toolbar!

---

## Part 2: Use the Extension (1 minute per visual)

### Step 1: Navigate to Power BI
1. Go to: https://app.powerbi.com
2. Log in if needed (you should already be logged in)
3. Navigate to your workspace
4. Open a **report in edit mode** (click Edit button if viewing)

### Step 2: Open the Extension
1. Click the **⚡ icon** in Chrome toolbar (or puzzle icon → Power BI Dashboard Builder)
2. A popup window will open with controls
3. You should see:
   - Table Name input (default: `bookingitems`)
   - Field Name input (default: `created_at`)
   - 4 manual control buttons
   - 1 auto button (📈 Create Line Chart)
   - Status area at bottom

### Step 3: Test Manual Controls (Optional)
**Try each button to see it work:**

1. **🔍 Click Data Pane Search**
   - Click this button
   - Watch the Data pane search box get focused
   - Status should show: "✅ Data pane search clicked!"

2. **📂 Expand Table**
   - Make sure Table Name is `bookingitems`
   - Click this button
   - Watch the table expand in Data pane
   - Status: "✅ Table 'bookingitems' expanded!"

3. **🔎 Search Field**
   - Make sure Field Name is `created_at`
   - Click this button
   - Watch the field appear in search results
   - Status: "✅ Searched for 'created_at'!"

4. **🎯 Drag Field to Canvas**
   - Click this button
   - Watch the field get dragged to canvas
   - A visual should start forming
   - Status: "✅ Field 'created_at' dragged!"

### Step 4: Use Auto Mode (RECOMMENDED)
**This is the fastest way!**

1. Click the **"📈 Create Line Chart (Auto)"** button (gold/yellow color)
2. Wait 5-10 seconds
3. Watch the extension:
   - Click search box ✅
   - Type "created_at" ✅
   - Drag to canvas ✅
   - Clear search ✅
   - Type "total_amount" ✅
   - Drag to canvas ✅
4. Status should show: "✅ Line Chart created!"
5. ✅ You now have a Line Chart with:
   - **X-axis**: created_at (booking date)
   - **Values**: total_amount (revenue)

---

## Part 3: Customize & Build More (Advanced)

### Create Different Visuals
1. Change **Table Name** to different table (e.g., `bookings`, `customers`)
2. Change **Field Name** to different field (e.g., `booking_date`, `customer_name`)
3. Click the manual buttons to build custom visuals

### Build Multiple Visuals
1. Create Line Chart (done above)
2. Click on blank canvas area
3. Change fields to create Bar Chart:
   - Table: `bookingitems`
   - Field: `category_name` → drag to canvas
   - Field: `total_amount` → drag to canvas
4. ✅ Bar Chart created!

### Modify the Extension Code
**Want to add more auto-functions?**
1. Open `chrome-extension/content.js` in a text editor
2. Copy the `createLineChart()` function
3. Rename it to `createBarChart()` (or whatever you want)
4. Change the field names inside
5. Save the file
6. Go to `chrome://extensions/`
7. Click the **reload icon** (🔄) on the extension card
8. Open `chrome-extension/popup.html` in text editor
9. Add a new button:
```html
<button class="button" id="createBarChart">📊 Create Bar Chart</button>
```
10. Open `chrome-extension/popup.js`
11. Add event listener:
```javascript
document.getElementById('createBarChart').addEventListener('click', async () => {
  updateStatus('📊 Creating Bar Chart...');
  const result = await sendMessageToContent('createBarChart');
  if (result?.success) {
    updateStatus('✅ Bar Chart created!');
  }
});
```
12. Save and reload extension
13. ✅ New button appears in popup!

---

## Troubleshooting

### Extension doesn't load
- Make sure Developer mode is ON
- Try reloading the extension (chrome://extensions/ → reload icon)
- Check console for errors (F12 → Console tab)

### Buttons don't work
- Make sure you're on a Power BI **report page** (not workspace list)
- Make sure report is in **edit mode** (not view-only)
- Refresh the Power BI page and try again
- Open Chrome DevTools (F12) and check Console for error messages

### Search box doesn't get focused
- The Data pane might be collapsed - expand it manually first
- The iframe might not have loaded - wait a few seconds and try again
- Check console logs for "✅ Found Data pane search input!" message

### Fields don't drag
- Make sure the table is expanded first (use "📂 Expand Table" button)
- Make sure the field name is spelled correctly (check Data pane)
- Try searching first ("🔎 Search Field"), then dragging

### Auto mode fails
- Break it down into manual steps to see where it fails
- Check if fields exist in the semantic model
- Make sure you have the correct table/field names

---

## Success Indicators

**You know it's working when:**
- ✅ Extension icon appears in Chrome toolbar
- ✅ Popup opens when you click the icon
- ✅ Status messages show success (green checkmarks)
- ✅ Console logs show extension messages (F12 → Console)
- ✅ Data pane search box gets focused when you click "🔍 Click Data Pane Search"
- ✅ Visuals appear on the report canvas
- ✅ Auto mode creates a complete Line Chart in 5-10 seconds

---

## Next Steps

Once the extension is working:
1. **Build your dashboard** using the extension
2. **Customize visuals** using Power BI's Visualizations pane
3. **Add more auto-functions** by editing the code
4. **Share the extension** with your team (zip the folder)
5. **Integrate with Power BI MCP** for AI-generated dashboard specs

🎉 **You now have a working solution to bypass ALL iframe restrictions!** 🎉


