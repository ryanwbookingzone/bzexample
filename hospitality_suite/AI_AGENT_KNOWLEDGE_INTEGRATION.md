# AI Agent Knowledge Integration Guide

## Overview
Enhanced crawler that extracts **structured data** (hours, amenities, contact info) AND **unstructured content** (full text for RAG) from venue websites.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   ENHANCED CRAWLER                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. Crawl fivestarparks.com (all locations)               │
│  2. Extract structured data (regex + BeautifulSoup)        │
│  3. Store in Supabase (fast structured queries)            │
│  4. Create RAG embeddings (semantic search)                 │
│  5. Store in Qdrant (natural language queries)             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
        ┌─────────────────────────────────────┐
        │    TWO DATA STORES (HYBRID MODEL)   │
        └─────────────────────────────────────┘
                 │                    │
                 ▼                    ▼
    ┌────────────────────┐  ┌──────────────────┐
    │    SUPABASE        │  │     QDRANT       │
    │  (Structured)      │  │  (Unstructured)  │
    ├────────────────────┤  ├──────────────────┤
    │ - Hours by day     │  │ - Full page text │
    │ - Amenity list     │  │ - Embeddings     │
    │ - Contact info     │  │ - Semantic       │
    │ - Address          │  │   search         │
    │ - Pricing          │  │                  │
    │ - Policies         │  │                  │
    └────────────────────┘  └──────────────────┘
                 │                    │
                 ▼                    ▼
        ┌─────────────────────────────────────┐
        │         AI VOICE/CHAT AGENT         │
        ├─────────────────────────────────────┤
        │                                     │
        │  QUERY ROUTER:                      │
        │                                     │
        │  Structured queries → Supabase      │
        │  "What are the hours?"              │
        │  "What's the phone number?"         │
        │  "Do they have wifi?"               │
        │                                     │
        │  Natural language → Qdrant RAG      │
        │  "Tell me about the amenities"      │
        │  "What's nearby?"                   │
        │  "What can I do there?"             │
        │                                     │
        └─────────────────────────────────────┘
```

## What Gets Extracted

### Per Location:
- ✅ **Operating Hours** (weekdays, weekends, by day)
- ✅ **Contact Info** (phone, email, address)
- ✅ **Amenities** (wifi, pool, hookups, pet-friendly, etc.)
- ✅ **Pricing** (rates, fees, packages)
- ✅ **Policies** (cancellation, check-in/out, rules)
- ✅ **Special Events** (seasonal activities, promotions)
- ✅ **Parking Info** (RV sites, pull-through, etc.)
- ✅ **Accessibility** (ADA compliance, wheelchair access)
- ✅ **Social Media** (Facebook, Instagram, Twitter links)
- ✅ **Images** (property photos)
- ✅ **Map Coordinates** (lat/lng for navigation)

### Global Info:
- ✅ **FAQs** (common questions + answers)
- ✅ **About** (company history, mission)
- ✅ **Contact** (main office info)

## Database Schema

### Supabase Table: `ai_agent_knowledge`

```sql
CREATE TABLE ai_agent_knowledge (
  id UUID PRIMARY KEY,
  venue_name TEXT UNIQUE,
  website TEXT,
  collection_name TEXT,  -- Qdrant collection
  structured_data JSONB,  -- All extracted data
  crawled_at TIMESTAMP,
  updated_at TIMESTAMP,
  is_active BOOLEAN
);
```

### JSONB Structure:

```json
{
  "venue_name": "Five Star Parks - Tampa",
  "website": "https://www.fivestarparks.com/tampa",
  "crawled_at": "2025-01-15T10:30:00Z",
  "locations": [
    {
      "url": "https://www.fivestarparks.com/tampa",
      "name": "Five Star RV Resort - Tampa",
      "address": {
        "street": "123 RV Way",
        "city": "Tampa",
        "state": "FL",
        "zip": "33612"
      },
      "phone": "813-555-0123",
      "email": "tampa@fivestarparks.com",
      "hours": {
        "weekdays": "8am - 6pm",
        "saturday": "9am - 5pm",
        "sunday": "10am - 4pm"
      },
      "amenities": [
        "wifi", "pool", "laundry", "full hookup",
        "50 amp", "pull-through", "pet-friendly"
      ],
      "pricing": {
        "prices_found": ["$65", "$85", "$120"]
      },
      "policies": [
        "Check-in: 3pm, Check-out: 11am",
        "Max 2 pets, $10/night fee"
      ],
      "special_events": [
        {
          "title": "Summer BBQ Series",
          "description": "Every Saturday in July..."
        }
      ],
      "parking_info": "500 sites, 300 pull-through",
      "accessibility": "ADA compliant, wheelchair accessible",
      "social_media": {
        "facebook": "https://facebook.com/fivestar",
        "instagram": "https://instagram.com/fivestar"
      },
      "images": ["https://cdn.../photo1.jpg", "..."],
      "map_coordinates": {
        "lat": "28.0636",
        "lng": "-82.4572"
      }
    }
  ],
  "global_info": {
    "faq": [
      {
        "question": "Do you have wifi?",
        "answer": "Yes, free wifi throughout the park"
      }
    ],
    "about": "Five Star Parks operates...",
    "contact": {
      "phone": "1-800-555-PARKS",
      "email": "info@fivestarparks.com"
    }
  }
}
```

## Helper Views for AI Agents

### 1. Hours Query
```sql
SELECT * FROM ai_agent_hours 
WHERE location_name ILIKE '%tampa%';
```

### 2. Amenities Query
```sql
SELECT amenity FROM ai_agent_amenities 
WHERE location_name ILIKE '%orlando%';
```

### 3. Contact Info Query
```sql
SELECT phone, email FROM ai_agent_contacts 
WHERE location_name ILIKE '%vegas%';
```

### 4. Smart Search (Postgres Function)
```sql
SELECT get_location_info('Five Star Parks', 'Tampa');
-- Returns full location JSON

SELECT * FROM search_knowledge('wifi');
-- Searches across hours, amenities, contacts, etc.
```

## Integration with AI Voice Agent

Update your `universal_agent_opensource.py` or `universal_agent_hybrid.py`:

```python
from supabase import create_client
import os

supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_SERVICE_ROLE_KEY")
)

class OpenSourceVoiceAgent(Agent):
    async def answer_question(self, question: str, venue_name: str):
        """
        Hybrid query approach:
        1. Try structured query first (fast!)
        2. Fall back to RAG if no match (semantic)
        """
        
        # Detect query type
        if any(word in question.lower() for word in ['hour', 'time', 'open', 'close']):
            # Structured query: Hours
            result = supabase.rpc('get_location_info', {
                'p_venue_name': venue_name
            }).execute()
            
            if result.data:
                hours = result.data.get('locations', [{}])[0].get('hours')
                return f"We're open {hours}"
        
        elif any(word in question.lower() for word in ['phone', 'call', 'number']):
            # Structured query: Phone
            result = supabase.from_('ai_agent_contacts').select('phone').ilike('venue_name', f'%{venue_name}%').execute()
            
            if result.data:
                phone = result.data[0]['phone']
                return f"Our phone number is {phone}"
        
        elif any(word in question.lower() for word in ['amenity', 'amenities', 'have', 'offer']):
            # Structured query: Amenities
            result = supabase.from_('ai_agent_amenities').select('amenity').ilike('venue_name', f'%{venue_name}%').execute()
            
            if result.data:
                amenities = [row['amenity'] for row in result.data]
                return f"We offer: {', '.join(amenities)}"
        
        else:
            # Fall back to RAG for complex/natural language questions
            retriever = self.retriever  # Your Qdrant RAG retriever
            docs = retriever.retrieve(question)
            
            # Use LLM to generate answer from docs
            context = "\n".join([doc.text for doc in docs])
            answer = self.llm.generate(
                f"Context: {context}\n\nQuestion: {question}\n\nAnswer:"
            )
            
            return answer
```

## Installation & Setup

### 1. Install Dependencies
```bash
cd hospitality_suite
pip install aiohttp beautifulsoup4 supabase qdrant-client llama-index sentence-transformers
```

### 2. Set Environment Variables
```bash
# .env file
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
QDRANT_URL=http://localhost:6333
```

### 3. Create Database Table
```bash
psql -U postgres -d hospitality -f database/ai-agent-knowledge-table.sql
```

### 4. Run Crawler
```bash
python run_fivestar_crawler.py
```

Expected output:
```
🕷️  Crawling https://www.fivestarparks.com/tampa for Five Star Parks - Tampa...
   Max pages: 50
   Crawling: https://www.fivestarparks.com/tampa
   Crawling: https://www.fivestarparks.com/tampa/amenities
   Crawling: https://www.fivestarparks.com/tampa/rates
   ...
   
✅ Crawled 23 pages
   Found 1 locations

💾 Saving to Supabase...
   ✅ Saved to Supabase (ID: abc-123-def)

🧠 Building RAG collection...
   Loaded 23 documents
   Created collection: fivestar_tampa
   ✅ RAG collection built: fivestar_tampa

📊 EXTRACTION SUMMARY
   Venue: Five Star Parks - Tampa
   Pages crawled: 23
   Locations found: 1
   
   📍 Five Star RV Resort - Tampa
      Address: {'city': 'Tampa', 'state': 'FL', 'zip': '33612'}
      Phone: 813-555-0123
      Hours: {'weekdays': '8am - 6pm', 'saturday': '9am - 5pm'}
      Amenities: 12 found

✅ COMPLETE!
```

## Testing AI Agent

### Test Structured Queries:
```python
# In your agent code
result = await agent.answer_question(
    "What are the hours for Tampa?",
    "Five Star Parks"
)
# Response: "We're open 8am - 6pm weekdays, 9am - 5pm Saturday"

result = await agent.answer_question(
    "What's the phone number?",
    "Five Star Parks - Tampa"
)
# Response: "Our phone number is 813-555-0123"

result = await agent.answer_question(
    "Do you have wifi?",
    "Five Star Parks"
)
# Response: "We offer: wifi, pool, laundry, full hookup, 50 amp, ..."
```

### Test RAG Queries:
```python
result = await agent.answer_question(
    "Tell me about the summer events",
    "Five Star Parks - Tampa"
)
# Response: "We have a Summer BBQ Series every Saturday in July..."
```

## Benefits

### ⚡ Fast Structured Queries
- Operating hours: <50ms (Postgres query)
- Contact info: <50ms
- Amenity list: <50ms

### 🧠 Smart Semantic Search
- Natural language questions: 200-500ms (RAG)
- Context-aware answers
- Handles complex queries

### 📊 Complete Coverage
- 12+ data types per location
- FAQ support
- Policy/rules tracking
- Event calendars

### 🔄 Easy Updates
- Re-run crawler to refresh data
- Incremental updates supported
- Version tracking with `crawled_at` timestamp

## Maintenance

### Update a Single Location:
```python
from enhanced_location_crawler import crawl_and_store_location

await crawl_and_store_location(
    venue_name="Five Star Parks - Tampa",
    website_url="https://www.fivestarparks.com/tampa",
    collection_name="fivestar_tampa",
    max_pages=50
)
```

### Check Data Freshness:
```sql
SELECT 
  venue_name,
  crawled_at,
  AGE(NOW(), crawled_at) AS age
FROM ai_agent_knowledge
ORDER BY crawled_at DESC;
```

### Search Logs:
```sql
-- Find locations missing hours
SELECT venue_name 
FROM ai_agent_knowledge
WHERE NOT (structured_data->'locations'->0->'hours')::text::boolean;

-- Find locations with amenity "wifi"
SELECT venue_name, location->>'name' AS location_name
FROM ai_agent_locations
WHERE location->'amenities' @> '["wifi"]'::jsonb;
```

## Roadmap

- [ ] Auto-refresh crawler (weekly cron job)
- [ ] Change detection (alert when hours change)
- [ ] Image OCR (extract text from menu images)
- [ ] Review scraping (Google, Yelp, TripAdvisor)
- [ ] Real-time availability (check-in/out dates)
- [ ] Multi-language support (Spanish, French)
- [ ] Voice optimization (phonetic spellings for TTS)

---

**Questions?** Check the code comments in `enhanced_location_crawler.py` or ask the agent!









