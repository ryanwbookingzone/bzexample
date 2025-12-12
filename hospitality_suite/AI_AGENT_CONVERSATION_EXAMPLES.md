# AI Agent Conversation Examples
## Using Enhanced Crawler Data

These examples show how the AI voice/chat agent uses the extracted data to answer customer questions.

---

## 🕐 Hours & Availability

### Example 1: Simple Hours Query
```
👤 Customer: "What are your hours?"

🤖 AI Agent: 
   [Structured Query → ai_agent_hours table → <50ms]
   
   "We're open 8am to 6pm Monday through Friday, 
    9am to 5pm on Saturday, and 10am to 4pm on Sunday."
```

### Example 2: Specific Day Query
```
👤 Customer: "Are you open on Sunday?"

🤖 AI Agent:
   [Structured Query → hours.sunday field]
   
   "Yes! We're open Sunday from 10am to 4pm."
```

### Example 3: Holiday Hours
```
👤 Customer: "Are you open on Christmas?"

🤖 AI Agent:
   [RAG Query → searches policies + events]
   
   "We're closed Christmas Day to give our staff time with family. 
    We'll reopen the day after Christmas at our regular hours."
```

---

## 📞 Contact Information

### Example 4: Phone Number
```
👤 Customer: "How do I call you?"

🤖 AI Agent:
   [Structured Query → ai_agent_contacts.phone]
   
   "You can reach us at 813-555-0123."
```

### Example 5: Email Contact
```
👤 Customer: "Can I email you?"

🤖 AI Agent:
   [Structured Query → ai_agent_contacts.email]
   
   "Yes! Email us at tampa@fivestarparks.com and we'll respond 
    within 24 hours."
```

### Example 6: Full Contact Info
```
👤 Customer: "How can I contact you?"

🤖 AI Agent:
   [Structured Query → multiple fields]
   
   "You can reach us at:
    📞 Phone: 813-555-0123
    📧 Email: tampa@fivestarparks.com
    📍 Address: 10025 Ulmerton Road, Tampa, FL 33612
    
    We're open 8am-6pm Monday-Friday!"
```

---

## 🏕️ Amenities & Features

### Example 7: Wifi Availability
```
👤 Customer: "Do you have wifi?"

🤖 AI Agent:
   [Structured Query → ai_agent_amenities where amenity='wifi']
   
   "Yes! We have free high-speed wifi throughout the entire park, 
    including all RV sites."
```

### Example 8: List All Amenities
```
👤 Customer: "What amenities do you offer?"

🤖 AI Agent:
   [Structured Query → ai_agent_amenities.amenity]
   
   "We offer: wifi, pool, hot tub, spa, laundry, full hookup, 
    50 amp, 30 amp, pull-through sites, pet-friendly facilities, 
    playground, dump station, propane, cable TV, store, golf, 
    fishing, and hiking trails!"
```

### Example 9: Pet Policy
```
👤 Customer: "Can I bring my dog?"

🤖 AI Agent:
   [Structured Query → amenities + RAG for detailed policy]
   
   "Yes, we're pet-friendly! We allow up to 2 pets per site 
    for a $10 per night fee. Pets must be leashed at all times. 
    We have designated pet walking areas and waste stations 
    throughout the park."
```

---

## 💰 Pricing & Reservations

### Example 10: Nightly Rate
```
👤 Customer: "How much is it per night?"

🤖 AI Agent:
   [Structured Query → pricing.prices_found]
   
   "Our nightly rates start at $65 for standard RV sites and 
    $85 for premium pull-through sites. Monthly rates available 
    starting at $1,200."
```

### Example 11: Monthly Rate
```
👤 Customer: "Do you have monthly rates?"

🤖 AI Agent:
   [RAG Query → searches pricing + FAQs]
   
   "Yes! Our monthly rates start at $1,200 per month with 
    discounts for extended stays. Contact us at 813-555-0123 
    for current availability and seasonal pricing."
```

### Example 12: Cancellation Policy
```
👤 Customer: "What's your cancellation policy?"

🤖 AI Agent:
   [Structured Query → policies array]
   
   "We require 48 hours notice for full refund. Cancellations 
    within 48 hours are subject to one night's fee."
```

---

## 🚐 RV-Specific Questions

### Example 13: Electric Service
```
👤 Customer: "Do you have 50 amp service?"

🤖 AI Agent:
   [Structured Query → amenities + parking_info]
   
   "Yes! All our sites include full hookups with both 50 amp 
    and 30 amp service available. Adapters are available at 
    the office if needed."
```

### Example 14: Pull-Through Sites
```
👤 Customer: "Do you have pull-through sites?"

🤖 AI Agent:
   [Structured Query → parking_info]
   
   "Yes! We have 300 pull-through sites out of 500 total. 
    All include full hookups (water, sewer, electric)."
```

### Example 15: Dump Station
```
👤 Customer: "Is there a dump station?"

🤖 AI Agent:
   [Structured Query → amenities + FAQ]
   
   "Yes, we have a free dump station available to all guests, 
    located near the main entrance."
```

---

## 📍 Location & Directions

### Example 16: Address Query
```
👤 Customer: "Where are you located?"

🤖 AI Agent:
   [Structured Query → ai_agent_contacts.address]
   
   "We're located at 10025 Ulmerton Road, Tampa, FL 33612. 
    Would you like directions?"
```

### Example 17: Navigation Help
```
👤 Customer: "Can you give me directions?"

🤖 AI Agent:
   [Structured Query → address + map_coordinates]
   
   "Our address is 10025 Ulmerton Road, Tampa, FL 33612. 
    You can use GPS coordinates: 28.0636, -82.4572. 
    We're just off I-275, exit 31B. Look for the blue 
    Five Star Parks sign!"
```

### Example 18: Nearby Attractions
```
👤 Customer: "What's nearby?"

🤖 AI Agent:
   [RAG Query → searches about section + location pages]
   
   "We're conveniently located near many Tampa attractions:
    - Busch Gardens (15 minutes)
    - Downtown Tampa (20 minutes)
    - Tampa International Airport (25 minutes)
    - Beaches (30 minutes)
    - Ybor City (25 minutes)"
```

---

## 🎉 Events & Activities

### Example 19: Special Events
```
👤 Customer: "Do you have any events coming up?"

🤖 AI Agent:
   [Structured Query → special_events array]
   
   "Yes! We have two exciting events:
    
    🍔 Summer BBQ Series - Every Saturday in July with live 
       music, games, and great food. Free for all guests!
    
    🎄 Holiday Light Show - December 1-31, drive through our 
       spectacular display nightly 6pm-9pm."
```

### Example 20: Activities
```
👤 Customer: "What can we do there?"

🤖 AI Agent:
   [Structured Query → amenities + RAG for details]
   
   "Tons of activities! We have:
    - Resort-style pool and hot tub
    - Playground for kids
    - Golf course nearby
    - Fishing pond
    - Hiking trails
    - Game room
    - Weekend events and socials
    
    Plus you're close to all Tampa attractions!"
```

---

## ♿ Accessibility

### Example 21: Wheelchair Access
```
👤 Customer: "Is your park wheelchair accessible?"

🤖 AI Agent:
   [Structured Query → accessibility field]
   
   "Yes! All our facilities are ADA compliant. We have 
    wheelchair accessible restrooms, ramps at all buildings, 
    and designated accessible parking spaces."
```

---

## 📱 Social Media

### Example 22: Social Links
```
👤 Customer: "Are you on Facebook?"

🤖 AI Agent:
   [Structured Query → social_media object]
   
   "Yes! Follow us on:
    📘 Facebook: facebook.com/fivestarparks
    📸 Instagram: @fivestarparks
    🐦 Twitter: @fivestarparks
    📺 YouTube: youtube.com/fivestarparks"
```

---

## 🔄 Complex Multi-Step Queries

### Example 23: Planning a Visit
```
👤 Customer: "I'm planning a visit next month with my dog. 
              What do I need to know?"

🤖 AI Agent:
   [Hybrid Query → Multiple tables + RAG]
   
   "Great! Here's what you need to know:
    
    🐕 Pets: We're pet-friendly! Up to 2 pets, $10/night fee. 
       Must be leashed. We have pet walking areas.
    
    💰 Pricing: $65/night for standard sites, $85 for premium. 
       Monthly rates available.
    
    📞 Reservations: Call 813-555-0123 or book online. We 
       recommend booking in advance for peak season.
    
    📍 Location: 10025 Ulmerton Road, Tampa, FL 33612
    
    🏕️ Amenities: Full hookups, wifi, pool, laundry, and more!
    
    Would you like me to help you make a reservation?"
```

### Example 24: Troubleshooting/FAQ
```
👤 Customer: "I have a 40-foot RV. Can you accommodate me?"

🤖 AI Agent:
   [Structured Query → parking_info + RAG]
   
   "Absolutely! We have 300 pull-through sites that can easily 
    accommodate 40-foot RVs. All sites include full hookups 
    with 50 amp service. We also have back-in sites if you 
    prefer. Would you like to check availability for specific 
    dates?"
```

---

## 📊 Performance Comparison

| Query Type | Data Source | Response Time | Example |
|-----------|-------------|---------------|---------|
| **Hours** | Supabase (Structured) | <50ms | "What are your hours?" |
| **Phone** | Supabase (Structured) | <50ms | "What's your number?" |
| **Amenities** | Supabase (Structured) | <50ms | "Do you have wifi?" |
| **Events** | Supabase (Structured) | <50ms | "Any events?" |
| **General Info** | Qdrant (RAG) | 200-500ms | "Tell me about Tampa" |
| **Complex** | Hybrid (Both) | 100-300ms | "Planning a visit..." |

---

## 🎯 Key Benefits

### ✅ Fast Responses
- Structured queries: <50ms (instant!)
- No LLM needed for simple facts
- Reduces API costs

### ✅ Accurate Data
- Direct from source (no hallucination)
- Always up-to-date after re-crawl
- Verified information

### ✅ Natural Language
- Handles variations: "hours", "open", "when", "time"
- Works with voice and text
- Understands context

### ✅ Fallback to RAG
- Complex questions use semantic search
- Combines multiple data points
- Generates natural answers

---

## 🛠️ Implementation Tips

### 1. Query Router Logic
```python
def route_query(question: str) -> str:
    """Determine if structured or RAG query"""
    
    # Keywords for structured queries
    structured_keywords = {
        'hours': ['hour', 'time', 'open', 'close', 'when'],
        'contact': ['phone', 'call', 'email', 'contact'],
        'amenities': ['amenity', 'have', 'offer', 'feature'],
        'pricing': ['price', 'cost', 'rate', 'how much'],
    }
    
    question_lower = question.lower()
    
    for query_type, keywords in structured_keywords.items():
        if any(keyword in question_lower for keyword in keywords):
            return query_type
    
    # Default to RAG
    return 'rag'
```

### 2. Confidence Scoring
```python
def get_answer_confidence(answer: str, source: str) -> float:
    """Score answer confidence"""
    
    if source == 'structured':
        return 1.0  # 100% confident (from database)
    elif source == 'rag':
        # Calculate based on retrieval score
        return 0.7  # 70% confident (from RAG)
    else:
        return 0.5  # 50% confident (fallback)
```

### 3. Error Handling
```python
async def safe_query(query_fn):
    """Wrapper for safe queries"""
    try:
        result = await query_fn()
        return result if result else None
    except Exception as e:
        logger.error(f"Query failed: {e}")
        return None

# Usage
result = await safe_query(lambda: supabase.from_('ai_agent_hours')...)
if not result:
    # Fall back to RAG
    result = await rag_query(question)
```

---

**Ready to implement?** Check `CRAWLER_QUICKSTART.md` for setup instructions!









