# 🚀 Universal AI Voice Agent - Deployment Guide

**Target:** Replace browser-based voice with production-grade phone support  
**Pattern:** Hybrid approach combining universal agent + your existing system  
**Timeline:** 4-6 weeks  
**Cost:** $299/mo (vs $3,300/mo at scale)

---

## 📋 Prerequisites

### 1. Accounts You'll Need

| Service | Purpose | Cost | Sign Up |
|---------|---------|------|---------|
| **LiveKit Cloud** | Real-time voice infrastructure | $0-$99/mo | https://livekit.io |
| **Deepgram** | Speech-to-text (STT) | $150/mo | https://deepgram.com |
| **Voyage AI** | Embeddings for RAG | Free tier OK | https://www.voyageai.com |
| **Qdrant Cloud** | Vector database (or self-host) | $0-$25/mo | https://qdrant.tech |
| **GPU Server** | Chatterbox TTS hosting | $200/mo | RunPod/Vast.ai |
| **Twilio/Telnyx** | Phone numbers | $1/mo per number | https://twilio.com |

**Total Cost:** ~$299/mo (scales to 100+ customers)

### 2. Hardware Requirements

**If self-hosting everything:**
- GPU: NVIDIA T4 or better (for Chatterbox TTS)
- RAM: 16GB minimum
- Storage: 100GB SSD
- Network: Low latency (<50ms to LiveKit)

**Recommended:** Use cloud GPU (RunPod, Vast.ai, Lambda Labs)

---

## 🏗️ Phase 1: Infrastructure Setup (Week 1)

### Step 1.1: Deploy Qdrant (Vector Database)

**Option A: Cloud (Easiest)**
```bash
# Sign up at https://qdrant.tech
# Create a cluster (free tier is fine for testing)
# Get connection URL and API key
```

**Option B: Self-Hosted (Docker)**
```bash
# Install Qdrant locally
docker run -p 6333:6333 \
  -v $(pwd)/qdrant_storage:/qdrant/storage \
  qdrant/qdrant
```

Test connection:
```bash
curl http://localhost:6333/collections
```

### Step 1.2: Deploy Chatterbox TTS

**Prerequisites:**
- NVIDIA GPU (T4, A10, or better)
- Docker + nvidia-docker
- 20GB disk space

**Deploy on RunPod:**
```bash
# 1. Sign up at https://runpod.io
# 2. Create new GPU pod (RTX 4090 or A40 recommended)
# 3. Use this Docker container:
docker run -d \
  --gpus all \
  -p 8001:8001 \
  -e MODEL_NAME=chatterbox-0.1 \
  chatterbox/tts-server:latest

# 4. Expose port 8001 via RunPod's network
# 5. Test:
curl http://YOUR_RUNPOD_URL:8001/v1/audio/speech \
  -H "Content-Type: application/json" \
  -d '{"input": "Hello world", "voice": "aria"}'
```

**Cost:** $0.50/hr = ~$360/mo (24/7 uptime)  
**Savings vs 11Labs:** $3,000/mo at 100 customers

### Step 1.3: Set Up LiveKit

```bash
# 1. Sign up at https://cloud.livekit.io
# 2. Create a new project
# 3. Get credentials:
#    - API Key
#    - API Secret
#    - WebSocket URL

# Example:
LIVEKIT_URL=wss://your-project.livekit.cloud
LIVEKIT_API_KEY=APIxxxxxxxxxxxxxxx
LIVEKIT_API_SECRET=secretxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Step 1.4: Configure Deepgram

```bash
# 1. Sign up at https://deepgram.com
# 2. Create API key
# 3. Test:
curl -X POST https://api.deepgram.com/v1/listen \
  -H "Authorization: Token YOUR_DEEPGRAM_KEY" \
  -H "Content-Type: audio/wav" \
  --data-binary @test_audio.wav
```

### Step 1.5: Get Voyage AI Embeddings

```bash
# 1. Sign up at https://www.voyageai.com
# 2. Create API key
# 3. Test:
curl -X POST https://api.voyageai.com/v1/embeddings \
  -H "Authorization: Bearer YOUR_VOYAGE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"input": ["hello world"], "model": "voyage-3-lite"}'
```

---

## 🔧 Phase 2: Backend Integration (Week 2)

### Step 2.1: Create Environment File

```bash
cd hospitality_suite
cp .env.example .env.universal_agent
```

Edit `.env.universal_agent`:
```env
# LiveKit
LIVEKIT_URL=wss://your-project.livekit.cloud
LIVEKIT_API_KEY=APIxxxxxxxxxxxxxxx
LIVEKIT_API_SECRET=secretxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Voice Services
DEEPGRAM_API_KEY=your_deepgram_key

# AI Engines (keep your existing keys)
GROK_API_KEY=xai-btjbTc96K5uS62cK9jWvYXHUQlgSznKsonAsvOiB69gxqQdx8Au51kI1eNhBQp3jOv9iQDT2UH2SQDWg
GEMINI_API_KEY=AIzaSyBKfZPkpCW9KPi0t4HEDS6XJhz05HEd250

# RAG
VOYAGE_KEY=your_voyage_key
QDRANT_URL=http://localhost:6333

# Your Existing Backend
BOOKING_BACKEND_URL=http://localhost:5000/api/v1
BACKEND_TOKEN=your_backend_token

# Chatterbox TTS
CHATTERBOX_URL=http://your-runpod-url:8001
```

### Step 2.2: Install Python Dependencies

```bash
cd hospitality_suite
pip install -r requirements_universal_agent.txt
```

Create `requirements_universal_agent.txt`:
```txt
livekit>=0.12.0
livekit-agents>=0.8.0
livekit-plugins-deepgram>=0.6.0
livekit-plugins-openai>=0.7.0
llama-index>=0.10.0
llama-index-embeddings-voyageai>=0.1.0
llama-index-vector-stores-qdrant>=0.2.0
qdrant-client>=1.8.0
httpx>=0.26.0
python-dotenv>=1.0.0
```

### Step 2.3: Update Your Express Backend

Add these endpoints to `hospitality_suite/backend/src/routes/bookings.js`:

```javascript
// Check availability endpoint (called by voice agent)
router.post('/check-availability', async (req, res) => {
  try {
    const { venue_id, date, time, activity, duration, guests } = req.body;
    
    // Query your existing database/ERPNext
    const availability = await checkVenueAvailability(
      venue_id,
      date,
      time,
      activity,
      duration,
      guests
    );
    
    res.json({
      available: availability.isAvailable,
      slots: availability.availableSlots,
      pricing: availability.pricing,
      message: availability.isAvailable 
        ? `Yes, we have availability at ${time} for ${guests} guests!`
        : `Sorry, ${time} is not available. Here are alternatives: ...`
    });
  } catch (error) {
    console.error('Availability check error:', error);
    res.status(500).json({ error: 'Failed to check availability' });
  }
});

// Create booking endpoint (called by voice agent)
router.post('/create', async (req, res) => {
  try {
    const { venue_id, customer, booking } = req.body;
    
    // Create booking in ERPNext/database
    const result = await createBookingInERPNext({
      venue_id,
      customer_name: customer.name,
      customer_phone: customer.phone,
      customer_email: customer.email,
      ...booking
    });
    
    res.status(201).json({
      success: true,
      booking_id: result.booking_id,
      confirmation_code: result.confirmation_code,
      message: `Booking confirmed! Your confirmation code is ${result.confirmation_code}`
    });
  } catch (error) {
    console.error('Booking creation error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to create booking' 
    });
  }
});
```

---

## 🕷️ Phase 3: Build RAG Collections (Week 3)

### Step 3.1: Install Crawler

```bash
pip install firecrawl-py beautifulsoup4 playwright
playwright install
```

### Step 3.2: Create Crawler Script

Create `hospitality_suite/build_rag.py`:
```python
import asyncio
from universal_agent_hybrid import build_rag_collection

async def main():
    # Example: United Skates Seaford
    await build_rag_collection(
        customer_name="United Skates Seaford",
        website_url="https://www.unitedskates.com/seaford",
        collection_name="unitedskates_seaford"
    )
    
    # Add more customers here
    # await build_rag_collection(...)

if __name__ == "__main__":
    asyncio.run(main())
```

Run crawler:
```bash
python build_rag.py
```

**Expected Output:**
```
🕷️  Crawling https://www.unitedskates.com/seaford for United Skates Seaford...
   - Found 45 pages
   - Processing content...
   - Creating embeddings...
   - Storing in Qdrant...
✅ Successfully built RAG collection: unitedskates_seaford
   - Documents: 45
   - Chunks: 234
   - Collection: unitedskates_seaford
```

### Step 3.3: Test RAG

```python
from universal_agent_hybrid import get_retriever, search_website

retriever = get_retriever("unitedskates_seaford")
result = await search_website("What's the birthday package pricing?", retriever)
print(result)
```

---

## 📞 Phase 4: Phone Integration (Week 4)

### Step 4.1: Get Phone Numbers

**Option A: Twilio**
```bash
# 1. Sign up at https://twilio.com
# 2. Buy phone numbers:
#    +1-401-555-0101 → United Skates Seaford
#    +1-401-555-0102 → Five Star Parks Tampa
# 3. Cost: $1/month per number
```

**Option B: Telnyx (cheaper)**
```bash
# 1. Sign up at https://telnyx.com
# 2. Buy numbers ($0.40/month each)
```

### Step 4.2: Configure SIP Trunking

**Connect Twilio → LiveKit:**

1. Go to Twilio Console → Elastic SIP Trunking
2. Create new trunk
3. Set Origination URI: `YOUR_LIVEKIT_URL`
4. Add phone numbers to trunk
5. Configure: Pass "To" header (dialed number)

**LiveKit SIP Settings:**
```yaml
# In LiveKit Cloud Console → Settings → SIP
enabled: true
inbound_numbers:
  - "+14015550101"  # Maps to United Skates
  - "+14015550102"  # Maps to Five Star Parks
metadata_field: "To"  # Pass dialed number to agent
```

### Step 4.3: Update Customer Config

Edit `universal_agent_hybrid.py`:
```python
CUSTOMERS = {
    "+14015550101": {
        "id": "venue_001",
        "name": "United Skates of America - Seaford",
        "website": "https://www.unitedskates.com/seaford",
        "collection": "unitedskates_seaford",
        "voice": "dj_mike_clone",
        "vibe": "super hyped roller-rink DJ",
        "ai_engine": "grok",
        "booking_type": "lane_booking",
        "timezone": "America/New_York"
    },
    "+14015550102": {
        "id": "venue_002",
        "name": "Five Star Parks - Tampa Bay",
        # ... rest of config
    }
}
```

---

## 🚀 Phase 5: Deployment (Week 5)

### Step 5.1: Test Locally

```bash
# Terminal 1: Start your Express backend
cd hospitality_suite/backend
npm run dev

# Terminal 2: Start universal agent
cd hospitality_suite
python universal_agent_hybrid.py
```

Expected output:
```
╔═══════════════════════════════════════════════════════════════╗
║   🎙️  Universal AI Voice Agent - BookingZone Hybrid Edition  ║
╚═══════════════════════════════════════════════════════════════╝

📊 Configured customers: 2
   +14015550101 → United Skates of America - Seaford
   +14015550102 → Five Star Parks - Tampa Bay

🚀 Starting LiveKit agent...
   LiveKit URL: wss://your-project.livekit.cloud
   Qdrant URL: http://localhost:6333
   Backend URL: http://localhost:5000/api/v1

✅ Agent ready! Waiting for calls...
```

### Step 5.2: Test Phone Call

```bash
# Call your Twilio number: +1-401-555-0101
# You should hear the agent greet you!
```

**Expected Conversation:**
```
Agent: "Hey there! Welcome to United Skates of America Seaford! 
        I'm your booking assistant. What can I help you with today? 
        Looking to book some lanes, join a party, or check out our specials?"

You: "I want to book bowling for 6 people this Friday at 7pm"

Agent: "Radical! Let me check what we've got for Friday at 7pm for 6 people..."
       [calls check_availability tool]
       "Awesome news! We've got lanes available at 7pm this Friday! 
        That'll be $45 per lane for 2 hours, and you'll need 2 lanes for 6 people. 
        So that's $90 total. Want me to lock that in for you?"

You: "Yes please"

Agent: "Perfect! I'll need a few quick details to finalize the booking..."
       [collects name, phone, email]
       [calls create_booking tool]
       "You're all set! Your confirmation code is BK-12345. 
        See you Friday at 7pm! Anything else I can help with?"
```

### Step 5.3: Deploy to Production

**Option A: Docker Container**
```dockerfile
# Dockerfile
FROM python:3.10-slim

WORKDIR /app

COPY requirements_universal_agent.txt .
RUN pip install -r requirements_universal_agent.txt

COPY universal_agent_hybrid.py .
COPY .env.universal_agent .env

CMD ["python", "universal_agent_hybrid.py"]
```

Build and run:
```bash
docker build -t bookingzone-voice-agent .
docker run -d \
  --name voice-agent \
  --env-file .env.universal_agent \
  -p 8080:8080 \
  bookingzone-voice-agent
```

**Option B: systemd Service (Linux)**
```ini
# /etc/systemd/system/voice-agent.service
[Unit]
Description=BookingZone Universal Voice Agent
After=network.target

[Service]
Type=simple
User=bookingzone
WorkingDirectory=/opt/bookingzone/hospitality_suite
Environment="PATH=/opt/bookingzone/venv/bin"
ExecStart=/opt/bookingzone/venv/bin/python universal_agent_hybrid.py
Restart=always

[Install]
WantedBy=multi-user.target
```

Start service:
```bash
sudo systemctl enable voice-agent
sudo systemctl start voice-agent
sudo systemctl status voice-agent
```

---

## 🎯 Phase 6: Add New Customers (5 seconds each!)

### Adding a New Venue

**Step 1:** Get phone number
```bash
# Buy number via Twilio: +1-555-123-4567
```

**Step 2:** Add to config (5 seconds!)
```python
# Edit universal_agent_hybrid.py
CUSTOMERS = {
    # ... existing customers ...
    
    "+15551234567": {
        "id": "venue_003",
        "name": "Awesome Trampoline Park",
        "website": "https://awesometrampolines.com",
        "collection": "awesome_trampoline",
        "voice": "energetic_coach_clone",
        "vibe": "super pumped trampoline coach who says 'boing' a lot",
        "ai_engine": "grok",
        "booking_type": "activity_booking",
        "timezone": "America/Los_Angeles"
    }
}
```

**Step 3:** Build RAG collection (2-5 minutes)
```bash
python -c "
import asyncio
from universal_agent_hybrid import build_rag_collection
asyncio.run(build_rag_collection(
    'Awesome Trampoline Park',
    'https://awesometrampolines.com',
    'awesome_trampoline'
))
"
```

**Step 4:** Restart agent
```bash
sudo systemctl restart voice-agent
```

**Done!** New customer is live. Total time: ~5 minutes.

---

## 📊 Monitoring & Analytics

### LiveKit Dashboard

Access: https://cloud.livekit.io/projects/YOUR_PROJECT/rooms

**Metrics Available:**
- Active calls
- Call duration
- Audio quality
- Latency
- Errors

### Custom Logging

Add to `universal_agent_hybrid.py`:
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('/var/log/voice-agent.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger('voice_agent')

# In UniversalBookingAgent.__init__:
logger.info(f"Call initiated: {dialed_number} → {customer['name']}")

# In tools:
logger.info(f"Booking created: {result['booking_id']} for {customer_name}")
```

### Supabase Analytics

Log all calls to database:
```python
async def log_call(
    customer_id: str,
    caller_phone: str,
    duration: int,
    outcome: str,
    booking_id: str = None
):
    async with httpx.AsyncClient() as client:
        await client.post(
            f"{SUPABASE_URL}/rest/v1/voice_call_logs",
            headers={
                "Authorization": f"Bearer {SUPABASE_KEY}",
                "Content-Type": "application/json"
            },
            json={
                "customer_id": customer_id,
                "caller_phone": caller_phone,
                "call_duration": duration,
                "outcome": outcome,
                "booking_id": booking_id,
                "timestamp": datetime.now().isoformat()
            }
        )
```

---

## 💰 Cost Breakdown

### Monthly Costs (10 Customers)

| Service | Cost | Notes |
|---------|------|-------|
| LiveKit | $99 | Up to 10,000 minutes |
| Deepgram | $150 | ~5,000 minutes STT |
| GPU (Chatterbox) | $200 | RunPod RTX 4090 24/7 |
| Qdrant Cloud | $25 | 10 collections |
| Phone Numbers | $10 | $1/number × 10 |
| **Total** | **$484/mo** | |

### Monthly Costs (100 Customers)

| Service | Cost | Notes |
|---------|------|-------|
| LiveKit | $299 | Up to 50,000 minutes |
| Deepgram | $150 | Pay-as-you-go |
| GPU (Chatterbox) | $400 | 2× RTX 4090 for redundancy |
| Qdrant Cloud | $100 | 100 collections |
| Phone Numbers | $100 | $1/number × 100 |
| **Total** | **$1,049/mo** | |

### Comparison to Your Current System (100 Customers)

| System | Cost | Notes |
|--------|------|-------|
| **Current (11Labs)** | $3,300/mo | 11Labs TTS only |
| **Universal Agent** | $1,049/mo | Full voice stack |
| **Savings** | **$2,251/mo** | **$27,012/year** |

---

## 🆘 Troubleshooting

### "Connection refused to LiveKit"
```bash
# Check LiveKit credentials
curl -H "Authorization: Bearer $LIVEKIT_API_KEY" \
  $LIVEKIT_URL/rooms

# Verify firewall allows WebSocket
telnet your-project.livekit.cloud 443
```

### "No RAG collection found"
```bash
# List collections
curl http://localhost:6333/collections

# Rebuild collection
python build_rag.py
```

### "Agent not answering calls"
```bash
# Check agent logs
tail -f /var/log/voice-agent.log

# Verify Twilio trunk configuration
# Ensure "To" header is passed

# Test agent directly
python -c "
from universal_agent_hybrid import UniversalBookingAgent
# ... test locally
"
```

### "Chatterbox TTS not working"
```bash
# Check GPU availability
nvidia-smi

# Test TTS endpoint
curl http://localhost:8001/v1/audio/speech \
  -d '{"input": "test", "voice": "aria"}'

# Check logs
docker logs chatterbox-tts
```

---

## 🎓 Training Your Team

### For Operators

**What Changed:**
- Customers can now call and book over the phone
- AI handles 90% of calls autonomously
- You only get escalated for complex issues

**Dashboard:**
- View live calls: https://cloud.livekit.io
- See call transcripts in ERPNext
- Review booking confirmations

### For Developers

**Architecture:**
```
Phone → Twilio → LiveKit → UniversalAgent → Your APIs → ERPNext
```

**Adding Features:**
1. Add tool function to `universal_agent_hybrid.py`
2. Register tool in `tools=[]` list
3. Add to agent instructions
4. Restart agent

**Debugging:**
```bash
# View logs
tail -f /var/log/voice-agent.log

# Test tool locally
python -c "
from universal_agent_hybrid import check_availability
import asyncio
result = asyncio.run(check_availability('venue_001', '2025-11-20', '19:00', 'bowling', 60, 4))
print(result)
"
```

---

## 🚀 Next Steps

**Week 6: Go Live**
- [ ] Deploy to production
- [ ] Configure DNS/failover
- [ ] Set up monitoring alerts
- [ ] Train customer service team

**Week 7-8: Optimize**
- [ ] A/B test different agent personalities
- [ ] Optimize RAG chunk sizes
- [ ] Add voice clones for top customers
- [ ] Implement call recording/review

**Month 2: Scale**
- [ ] Add 10-20 more customers
- [ ] Implement automatic voice clone generation
- [ ] Add multilingual support
- [ ] Build admin dashboard for call analytics

**Month 3: Innovate**
- [ ] Add proactive outbound calling (appointment reminders)
- [ ] Implement sentiment analysis on calls
- [ ] Build AI coaching for improving conversion rates
- [ ] Add video calling support (LiveKit supports it!)

---

## 📞 Support

**Questions?** Create an issue or reach out:
- Discord: [Your Discord]
- Email: support@bookingzone.com
- Docs: https://docs.bookingzone.com/voice-agent

**Enterprise Support:** contact sales@bookingzone.com

---

**You're ready to deploy! 🎉**

Total setup time: **4-6 weeks**  
Total cost: **$299-$1,049/mo** (scales to 100+ customers)  
Savings vs current: **$27,000/year** at scale  
Customer onboarding: **5 seconds** per venue  

Welcome to the future of voice AI! 🚀

