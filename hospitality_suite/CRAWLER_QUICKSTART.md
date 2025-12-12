# Enhanced Crawler - Quick Start Guide

## 🚀 Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd hospitality_suite
pip install -r requirements-crawler.txt
```

### Step 2: Configure Environment
Create `.env` file:
```env
# Supabase (for structured data storage)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Qdrant (for RAG embeddings)
QDRANT_URL=http://localhost:6333

# Optional: If using hosted Qdrant
QDRANT_API_KEY=your-qdrant-api-key
```

### Step 3: Create Database Table
```bash
# Connect to your Supabase database
psql -h db.your-project.supabase.co -U postgres -d postgres

# Or use Supabase SQL Editor (https://app.supabase.com)
# Copy/paste contents of: database/ai-agent-knowledge-table.sql
```

### Step 4: Start Qdrant (if local)
```bash
docker run -p 6333:6333 qdrant/qdrant
```

## 📊 Usage

### Run Crawler for All Locations
```bash
python run_fivestar_crawler.py
```

Expected output:
```
🕷️  Crawling https://www.fivestarparks.com/tampa for Five Star Parks - Tampa...
   Crawling: https://www.fivestarparks.com/tampa
   Crawling: https://www.fivestarparks.com/tampa/amenities
   ...
   
✅ Crawled 23 pages
   Found 1 locations
   
💾 Saving to Supabase...
   ✅ Saved to Supabase

🧠 Building RAG collection...
   ✅ RAG collection built: fivestar_tampa
   
📍 Five Star RV Resort - Tampa
   Address: Tampa, FL 33612
   Phone: 813-555-0123
   Hours: 8am - 6pm weekdays
   Amenities: 12 found
```

### Crawl Single Location (Custom)
```python
from enhanced_location_crawler import crawl_and_store_location
import asyncio

async def main():
    await crawl_and_store_location(
        venue_name="Five Star Parks - Tampa",
        website_url="https://www.fivestarparks.com/tampa",
        collection_name="fivestar_tampa",
        max_pages=50
    )

asyncio.run(main())
```

## 🤖 Using with AI Agent

### Update Your Voice Agent

Add to `universal_agent_opensource.py` or `universal_agent_hybrid.py`:

```python
from supabase import create_client
import os

# Initialize Supabase
supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_SERVICE_ROLE_KEY")
)

class OpenSourceVoiceAgent(Agent):
    
    async def answer_question(self, question: str, venue_name: str):
        """
        Hybrid query: Structured first, RAG fallback
        """
        question_lower = question.lower()
        
        # ========== STRUCTURED QUERIES (FAST) ==========
        
        # Hours query
        if any(word in question_lower for word in ['hour', 'time', 'open', 'close', 'when']):
            result = supabase.from_('ai_agent_hours') \
                .select('hours, location_name') \
                .ilike('venue_name', f'%{venue_name}%') \
                .limit(1) \
                .execute()
            
            if result.data:
                hours = result.data[0]['hours']
                location = result.data[0]['location_name']
                return f"{location} is open {hours}"
        
        # Phone query
        elif any(word in question_lower for word in ['phone', 'call', 'number', 'contact']):
            result = supabase.from_('ai_agent_contacts') \
                .select('phone, location_name') \
                .ilike('venue_name', f'%{venue_name}%') \
                .limit(1) \
                .execute()
            
            if result.data:
                phone = result.data[0]['phone']
                location = result.data[0]['location_name']
                return f"{location} phone number is {phone}"
        
        # Amenities query
        elif any(word in question_lower for word in ['amenity', 'amenities', 'have', 'offer', 'feature']):
            result = supabase.from_('ai_agent_amenities') \
                .select('amenity') \
                .ilike('venue_name', f'%{venue_name}%') \
                .execute()
            
            if result.data:
                amenities = [row['amenity'] for row in result.data]
                amenities_list = ', '.join(amenities[:10])  # Limit to 10
                return f"We offer: {amenities_list}"
        
        # Address query
        elif any(word in question_lower for word in ['address', 'location', 'where', 'directions']):
            result = supabase.from_('ai_agent_contacts') \
                .select('address, location_name') \
                .ilike('venue_name', f'%{venue_name}%') \
                .limit(1) \
                .execute()
            
            if result.data:
                address = result.data[0]['address']
                location = result.data[0]['location_name']
                return f"{location} is located at {address}"
        
        # ========== RAG QUERY (SEMANTIC) ==========
        else:
            # Use existing RAG retriever
            retriever = self.retriever
            docs = retriever.retrieve(question)
            
            if not docs:
                return "I don't have information about that. Can you rephrase?"
            
            # Generate answer from retrieved docs
            context = "\n".join([doc.text for doc in docs[:3]])
            
            # Use your LLM to generate natural answer
            answer = await self._generate_answer(question, context)
            
            return answer
    
    async def _generate_answer(self, question: str, context: str) -> str:
        """Generate answer using LLM"""
        # Use your existing LLM (Grok, Gemini, etc.)
        prompt = f"""Based on the following information, answer the question.

Context:
{context}

Question: {question}

Answer (be concise and friendly):"""
        
        # Call your LLM here
        # response = await self.llm.generate(prompt)
        # return response
        
        return "Answer generated from context"
```

### Test It!

```python
# Test structured queries
response = await agent.answer_question(
    "What are the hours?",
    "Five Star Parks - Tampa"
)
print(response)
# Output: "Five Star RV Resort - Tampa is open 8am - 6pm weekdays, 9am - 5pm Saturday"

response = await agent.answer_question(
    "Do you have wifi?",
    "Five Star Parks"
)
print(response)
# Output: "We offer: wifi, pool, laundry, full hookup, 50 amp, ..."

response = await agent.answer_question(
    "What's the phone number?",
    "Five Star Parks - Tampa"
)
print(response)
# Output: "Five Star RV Resort - Tampa phone number is 813-555-0123"
```

## 🔍 Verify Data

### Check Supabase
```sql
-- View all crawled venues
SELECT 
  venue_name,
  crawled_at,
  location_count
FROM ai_agent_knowledge
ORDER BY crawled_at DESC;

-- View hours for all locations
SELECT * FROM ai_agent_hours;

-- View amenities
SELECT 
  venue_name,
  location_name,
  COUNT(*) AS amenity_count
FROM ai_agent_amenities
GROUP BY venue_name, location_name;

-- Search for specific info
SELECT * FROM search_knowledge('wifi');
SELECT * FROM search_knowledge('9am');
```

### Check Qdrant
```bash
# List collections
curl http://localhost:6333/collections

# Get collection info
curl http://localhost:6333/collections/fivestar_tampa
```

## 🛠️ Troubleshooting

### Issue: "Table ai_agent_knowledge does not exist"
**Solution:** Run the SQL file first:
```bash
# In Supabase SQL Editor
# Copy/paste: database/ai-agent-knowledge-table.sql
```

### Issue: "Cannot connect to Qdrant"
**Solution:** Start Qdrant container:
```bash
docker run -p 6333:6333 qdrant/qdrant
```

### Issue: "Crawler finds no data"
**Solution:** Check if URLs are correct:
```python
# Test single page first
from enhanced_location_crawler import LocationCrawler
import asyncio

async def test():
    crawler = LocationCrawler(
        "https://www.fivestarparks.com/tampa",
        "Test"
    )
    urls = await crawler.crawl_all_pages(max_pages=5)
    print(f"Found {len(urls)} pages")
    print(crawler.location_data)

asyncio.run(test())
```

### Issue: "Extraction returns None"
**Solution:** The website structure may differ. Update regex patterns in:
- `_extract_hours()`
- `_extract_phone()`
- `_extract_amenities()`

## 📝 Customization

### Add New Extraction Pattern

Edit `enhanced_location_crawler.py`:

```python
def _extract_custom_field(self, soup: BeautifulSoup) -> Optional[str]:
    """Extract your custom field"""
    # Example: Extract check-in time
    text = soup.get_text()
    match = re.search(r'check-in:?\s*([\d:apm\s]+)', text.lower())
    return match.group(1) if match else None

# Add to _extract_location_data():
location["check_in_time"] = self._extract_custom_field(soup)
```

### Change Crawl Depth

```python
await crawl_and_store_location(
    venue_name="Five Star Parks - Tampa",
    website_url="https://www.fivestarparks.com/tampa",
    collection_name="fivestar_tampa",
    max_pages=100  # Increase from 50 to 100
)
```

### Add More Locations

Edit `run_fivestar_crawler.py`:

```python
locations = [
    # ... existing locations ...
    {
        "name": "Five Star Parks - New Location",
        "url": "https://www.fivestarparks.com/new-location",
        "collection": "fivestar_newlocation"
    },
]
```

## 📚 Next Steps

1. **Schedule Auto-Updates**
   - Add cron job to re-crawl weekly
   - Detect changes and send alerts

2. **Expand Coverage**
   - Add more venue types (hotels, restaurants)
   - Multi-language support

3. **Enhance Extraction**
   - OCR for images (menu prices, signs)
   - Review scraping (Google, Yelp)

4. **Monitor Quality**
   - Track extraction success rate
   - Alert on missing data

---

**Need help?** Check `AI_AGENT_KNOWLEDGE_INTEGRATION.md` for full documentation!









