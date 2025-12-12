# 🚀 Crawler Setup - Do This Now

## ⚡ Quick Setup (5 minutes)

### Step 1: Install Dependencies (1 minute)

```powershell
cd hospitality_suite
pip install -r requirements-crawler.txt
```

Expected output:
```
Successfully installed aiohttp-3.9.0 beautifulsoup4-4.12.0 supabase-2.0.0 ...
```

---

### Step 2: Configure Environment Variables (2 minutes)

#### Option A: Use Existing Supabase (if you have one)

Find your Supabase credentials from the ERP frontend:

```powershell
# Copy .env.example to .env
copy .env.example .env

# Edit .env and add your Supabase credentials
notepad .env
```

Look for Supabase credentials in:
- `erp-frontend/.env.local`
- Or get from: https://app.supabase.com → Your Project → Settings → API

You need:
- `SUPABASE_URL` (looks like: https://xxxxx.supabase.co)
- `SUPABASE_SERVICE_ROLE_KEY` (long key starting with "eyJ...")

#### Option B: Quick Test Without Supabase

For testing extraction only (without saving to database):

```powershell
# Create minimal .env
echo QDRANT_URL=http://localhost:6333 > .env
```

---

### Step 3: Start Qdrant (1 minute)

#### Option A: Docker (Recommended)

```powershell
docker run -d -p 6333:6333 qdrant/qdrant
```

#### Option B: Skip Qdrant for Now

Edit `test_crawler.py` and comment out RAG parts (lines with `qdrant`).

---

### Step 4: Test Crawler (1 minute)

```powershell
python test_crawler.py
```

Expected output:
```
🚀 ENHANCED CRAWLER TEST SUITE

🧪 CRAWLER TEST - Single Page
============================================================

📍 Testing URL: https://www.fivestarparks.com/tampa
   This will crawl up to 5 pages to test extraction...

🕷️  Starting crawl...
   Crawling: https://www.fivestarparks.com/tampa
   Crawling: https://www.fivestarparks.com/tampa/amenities
   ...

✅ Crawled 5 pages:
   1. https://www.fivestarparks.com/tampa
   2. https://www.fivestarparks.com/tampa/amenities
   ...

📊 EXTRACTED DATA:
============================================================

📍 Locations Found: 1

   LOCATION 1:
   Name: Five Star RV Resort - Tampa
   Phone: 813-555-0123
   Hours:
      weekdays: 8am - 6pm
      saturday: 9am - 5pm
   Amenities (12 found):
      - wifi
      - pool
      ...

💾 Full data saved to: test_crawler_output.json
```

---

## ✅ Success Checklist

After running `python test_crawler.py`:

- [ ] Dependencies installed (no errors)
- [ ] .env file created with credentials
- [ ] Test crawler ran successfully
- [ ] Extracted data saved to `test_crawler_output.json`
- [ ] Hours, phone, amenities found in output

---

## 🔧 Troubleshooting

### Issue 1: "ModuleNotFoundError"
```
Solution: Install dependencies
→ pip install -r requirements-crawler.txt
```

### Issue 2: "SUPABASE_URL not found"
```
Solution: Create .env file
→ copy .env.example .env
→ Edit .env with your credentials
```

### Issue 3: "Cannot connect to Qdrant"
```
Solution: Either start Qdrant or skip RAG for now
→ docker run -d -p 6333:6333 qdrant/qdrant
OR
→ Comment out Qdrant code in test_crawler.py
```

### Issue 4: "No locations found"
```
Solution: The website structure may be different
→ Check test_crawler_output.json to see what was extracted
→ Try a different URL (e.g., different location page)
→ This is OK for testing extraction patterns!
```

### Issue 5: "SSL Certificate error"
```
Solution: Add SSL context to aiohttp
→ Open enhanced_location_crawler.py
→ Line ~50: async with aiohttp.ClientSession() as session:
→ Change to: async with aiohttp.ClientSession(connector=aiohttp.TCPConnector(ssl=False)) as session:
```

---

## 🎯 What's Next?

### If Test Worked ✅

1. **Create Supabase Table**
   - Go to: https://app.supabase.com → SQL Editor
   - Copy/paste: `database/ai-agent-knowledge-table.sql`
   - Click "Run"

2. **Run Full Crawl**
   ```powershell
   python run_fivestar_crawler.py
   ```

3. **Integrate with AI Agent**
   - Follow: `AI_AGENT_KNOWLEDGE_INTEGRATION.md`

### If Test Failed ❌

1. Check `test_crawler_output.json` to see what was extracted
2. Review error messages
3. Try troubleshooting steps above
4. You can still test extraction patterns even without full data

---

## 📚 More Help

- **Full Setup Guide:** `CRAWLER_QUICKSTART.md`
- **Integration Guide:** `AI_AGENT_KNOWLEDGE_INTEGRATION.md`
- **Conversation Examples:** `AI_AGENT_CONVERSATION_EXAMPLES.md`
- **Complete Summary:** `CRAWLER_COMPLETE_SUMMARY.md`

---

## 💡 Quick Test (No Setup Required)

Want to test extraction without any setup?

```python
# test_extraction_only.py
import asyncio
from bs4 import BeautifulSoup
from enhanced_location_crawler import LocationCrawler

async def quick_test():
    # Test HTML
    html = """
    <html>
        <body>
            <h1>Five Star Parks - Tampa</h1>
            <p>Phone: (813) 555-0123</p>
            <p>Hours: Monday-Friday 8am-5pm</p>
        </body>
    </html>
    """
    
    soup = BeautifulSoup(html, 'html.parser')
    crawler = LocationCrawler("http://test.com", "Test")
    
    print("Name:", crawler._extract_location_name(soup))
    print("Phone:", crawler._extract_phone(soup))
    print("Hours:", crawler._extract_hours(soup))

asyncio.run(quick_test())
```

Run: `python test_extraction_only.py`

---

**Ready? Let's go!** 🚀

```powershell
python test_crawler.py
```









