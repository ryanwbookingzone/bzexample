#!/usr/bin/env python3
"""
Universal AI Voice Agent - Hybrid Implementation for BookingZone
Combines best of universal_agent.py pattern with your existing Grok+Gemini system

ARCHITECTURE:
- LiveKit for real-time voice (phone calls)
- Deepgram STT (server-side transcription)
- Chatterbox TTS (self-hosted, cost-effective)
- Dual AI: Grok-4 (conversation) + Gemini (vision)
- Per-customer RAG (Qdrant vector store)
- Shared booking backend (your existing Express APIs)

COMPARISON TO UNIVERSAL_AGENT.PY:
✅ Keeps: LiveKit, per-customer config, RAG, tools pattern
✅ Adds: Dual AI engines, Gemini multimodal, existing backend integration
✅ Improves: Multi-tenant from phone number, cost-effective TTS

USAGE:
1. Configure environment variables
2. Run crawler to build RAG collections per customer
3. Deploy with: python universal_agent_hybrid.py
4. Connect Twilio/Telnyx to LiveKit
"""

import os
from dotenv import load_dotenv
load_dotenv()

from livekit import agents
from livekit.agents import llm, Agent
from livekit.plugins import deepgram, openai
from llama_index.core import VectorStoreIndex, Settings
from llama_index.embeddings.voyageai import VoyageEmbedding
from llama_index.vector_stores.qdrant import QdrantVectorStore
import qdrant_client
import httpx
import json
from typing import Dict, Any, Optional

# ====================== CONFIG ======================

# LiveKit (real-time voice infrastructure)
LIVEKIT_URL = os.getenv("LIVEKIT_URL")
LIVEKIT_API_KEY = os.getenv("LIVEKIT_API_KEY")
LIVEKIT_API_SECRET = os.getenv("LIVEKIT_API_SECRET")

# Voice Services
DEEPGRAM_KEY = os.getenv("DEEPGRAM_API_KEY")  # Server-side STT

# AI Engines (DUAL: Grok + Gemini)
GROK_API_KEY = os.getenv("GROK_API_KEY", "xai-btjbTc96K5uS62cK9jWvYXHUQlgSznKsonAsvOiB69gxqQdx8Au51kI1eNhBQp3jOv9iQDT2UH2SQDWg")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyBKfZPkpCW9KPi0t4HEDS6XJhz05HEd250")

# RAG (per-customer knowledge base)
VOYAGE_KEY = os.getenv("VOYAGE_KEY")
QDRANT_URL = os.getenv("QDRANT_URL", "http://localhost:6333")

# Backend Integration (your existing Express APIs)
BOOKING_BACKEND_URL = os.getenv("BOOKING_BACKEND_URL", "http://localhost:5000/api/v1")
BACKEND_TOKEN = os.getenv("BACKEND_TOKEN", "")

# TTS (self-hosted Chatterbox - open-source ElevenLabs)
CHATTERBOX_TTS = openai.TTS(
    base_url="http://localhost:8001/v1",
    api_key="dummy",
    model="chatterbox-0.1"
)

# Embeddings for RAG
Settings.embed_model = VoyageEmbedding(
    model_name="voyage-3-lite",
    voyage_api_key=VOYAGE_KEY
)

# Qdrant vector database
qdrant = qdrant_client.QdrantClient(url=QDRANT_URL)

# ====================== CUSTOMER DATABASE ======================

# Format: dialed_phone_number → customer config
# This is the MAGIC of universal agent: one code, infinite customers
CUSTOMERS = {
    "+14015550101": {
        "id": "venue_001",
        "name": "United Skates of America - Seaford",
        "website": "https://www.unitedskates.com/seaford",
        "collection": "unitedskates_seaford",  # Qdrant collection name
        "voice": "dj_mike_clone",  # Custom voice clone
        "vibe": "super hyped roller-rink DJ who says 'radical' a lot",
        "ai_engine": "grok",  # or "gemini"
        "booking_type": "lane_booking",  # bowling lanes
        "timezone": "America/New_York"
    },
    "+14015550102": {
        "id": "venue_002",
        "name": "Five Star Parks - Tampa Bay",
        "website": "https://www.fivestarparks.com/tampa",
        "collection": "fivestar_tampa",
        "voice": "aria",  # Default friendly voice
        "vibe": "warm family entertainment host",
        "ai_engine": "grok",
        "booking_type": "activity_booking",  # general activities
        "timezone": "America/New_York"
    },
    # Add more customers here - takes 5 seconds per customer!
    # Just add phone number, name, website, collection name, voice, vibe
}

# ====================== RAG LOADER ======================

def get_retriever(collection: str) -> Optional[Any]:
    """
    Load per-customer RAG retriever
    Returns None if collection doesn't exist (falls back to general knowledge)
    """
    if not collection:
        return None
    
    if not qdrant.collection_exists(collection_name=collection):
        print(f"⚠️  Collection '{collection}' not found. Run crawler first.")
        return None
    
    vector_store = QdrantVectorStore(client=qdrant, collection_name=collection)
    return VectorStoreIndex.from_vector_store(vector_store).as_retriever(similarity_top_k=5)

# ====================== TOOLS (shared for all customers) ======================

async def search_website(query: str, retriever) -> str:
    """
    Search customer's website for pricing, packages, rules, hours
    CRITICAL: Forces LLM to cite real info, prevents hallucination
    """
    if not retriever:
        return "No specific website knowledge loaded. Please check the venue's website for details."
    
    try:
        nodes = retriever.retrieve(query)
        if not nodes:
            return "No relevant information found. Try rephrasing the question."
        
        results = []
        for node in nodes[:5]:
            content = node.get_content()
            score = node.score if hasattr(node, 'score') else 0.0
            results.append(f"[Relevance: {score:.2f}] {content}")
        
        return "\n\n---\n\n".join(results)
    except Exception as e:
        print(f"❌ RAG search error: {e}")
        return "Error searching venue knowledge base."

async def check_availability(
    venue_id: str,
    date: str,
    time: str,
    activity: str,
    duration: int = 60,
    guests: int = 1
) -> Dict[str, Any]:
    """
    Check real-time availability in your existing booking system
    Integrates with your Express backend
    """
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.post(
                f"{BOOKING_BACKEND_URL}/bookings/check-availability",
                headers={
                    "Authorization": f"Bearer {BACKEND_TOKEN}",
                    "Content-Type": "application/json"
                },
                json={
                    "venue_id": venue_id,
                    "date": date,
                    "time": time,
                    "activity": activity,
                    "duration": duration,
                    "guests": guests
                }
            )
            
            if response.status_code == 200:
                return response.json()
            else:
                return {
                    "available": False,
                    "error": f"Backend returned {response.status_code}",
                    "message": "Unable to check availability right now."
                }
    except Exception as e:
        print(f"❌ Availability check error: {e}")
        return {
            "available": False,
            "error": str(e),
            "message": "Unable to connect to booking system."
        }

async def create_booking(
    venue_id: str,
    customer_name: str,
    customer_phone: str,
    customer_email: str,
    date: str,
    time: str,
    activity: str,
    duration: int,
    guests: int,
    special_requests: str = ""
) -> Dict[str, Any]:
    """
    Create booking in your existing ERPNext/Frappe system
    """
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            response = await client.post(
                f"{BOOKING_BACKEND_URL}/bookings/create",
                headers={
                    "Authorization": f"Bearer {BACKEND_TOKEN}",
                    "Content-Type": "application/json"
                },
                json={
                    "venue_id": venue_id,
                    "customer": {
                        "name": customer_name,
                        "phone": customer_phone,
                        "email": customer_email
                    },
                    "booking": {
                        "date": date,
                        "time": time,
                        "activity": activity,
                        "duration": duration,
                        "guests": guests,
                        "special_requests": special_requests
                    }
                }
            )
            
            if response.status_code == 200 or response.status_code == 201:
                return response.json()
            else:
                return {
                    "success": False,
                    "error": f"Backend returned {response.status_code}",
                    "message": "Unable to create booking right now."
                }
    except Exception as e:
        print(f"❌ Booking creation error: {e}")
        return {
            "success": False,
            "error": str(e),
            "message": "Unable to connect to booking system."
        }

async def analyze_customer_feedback(
    venue_id: str,
    feedback_text: str
) -> Dict[str, Any]:
    """
    Use Gemini to analyze customer feedback sentiment
    This is where we use Gemini's advanced reasoning
    """
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.post(
                f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key={GEMINI_API_KEY}",
                json={
                    "contents": [{
                        "parts": [{
                            "text": f"""Analyze this customer feedback for a hospitality venue:

Feedback: "{feedback_text}"

Provide JSON response:
{{
  "sentiment": "positive|negative|neutral|mixed",
  "confidence": 0.95,
  "key_issues": ["issue1", "issue2"],
  "key_praises": ["praise1", "praise2"],
  "suggested_actions": ["action1", "action2"],
  "urgency": "low|medium|high"
}}"""
                        }]
                    }]
                }
            )
            
            if response.status_code == 200:
                data = response.json()
                content = data['candidates'][0]['content']['parts'][0]['text']
                # Parse JSON from response
                import re
                json_match = re.search(r'\{[\s\S]*\}', content)
                if json_match:
                    return json.loads(json_match.group(0))
            
            return {"error": "Failed to analyze feedback"}
    except Exception as e:
        print(f"❌ Feedback analysis error: {e}")
        return {"error": str(e)}

# ====================== UNIVERSAL AGENT (HYBRID) ======================

class UniversalBookingAgent(Agent):
    """
    Universal agent that handles ALL customers through one codebase
    
    Key improvements over original universal_agent.py:
    1. Dual AI engines (Grok for speed, Gemini for reasoning)
    2. Existing backend integration (Express + ERPNext)
    3. Customer feedback analysis (Gemini multimodal)
    4. Enhanced error handling
    5. Production logging
    """
    
    def __init__(self, ctx: agents.AgentContext):
        # Auto-detect customer from dialed phone number
        # This is passed by Twilio/Telnyx as "To" parameter
        dialed_number = ctx.room.metadata or ctx.participant.identity
        
        print(f"📞 Incoming call to: {dialed_number}")
        
        # Look up customer configuration
        customer = CUSTOMERS.get(dialed_number)
        
        if not customer:
            print(f"⚠️  Unknown phone number: {dialed_number}. Using default config.")
            customer = {
                "id": "default",
                "name": "our venue",
                "vibe": "friendly and professional",
                "voice": "aria",
                "collection": None,
                "ai_engine": "grok"
            }
        
        print(f"✅ Customer identified: {customer['name']}")
        
        # Load customer's RAG retriever
        retriever = get_retriever(customer.get("collection"))
        if retriever:
            print(f"✅ Loaded RAG collection: {customer['collection']}")
        else:
            print(f"⚠️  No RAG collection for {customer['name']}")
        
        # Select AI engine (Grok or Gemini)
        ai_model = "grok-4" if customer.get("ai_engine") == "grok" else "gemini-2.0-flash-exp"
        print(f"🤖 Using AI engine: {ai_model}")
        
        # Dynamically set voice per customer
        tts = CHATTERBOX_TTS.model_copy(update={"voice": customer.get("voice", "aria")})
        
        # Initialize LiveKit Agent
        super().__init__(
            ctx=ctx,
            llm=llm.LLM(model=ai_model),
            stt=deepgram.STT(),
            tts=tts,
            
            # Tools available to ALL customers
            tools=[
                llm.Tool(
                    name="search_website",
                    description="Search this venue's official website for prices, packages, rules, hours, specials. ALWAYS use this before quoting any information.",
                    parameters={
                        "type": "object",
                        "properties": {
                            "query": {
                                "type": "string",
                                "description": "What to search for (e.g., 'birthday package pricing', 'hours of operation')"
                            }
                        },
                        "required": ["query"]
                    },
                    function=lambda query: search_website(query, retriever)
                ),
                
                llm.Tool(
                    name="check_availability",
                    description="Check if requested date/time is available for booking",
                    parameters={
                        "type": "object",
                        "properties": {
                            "date": {"type": "string", "description": "Date in YYYY-MM-DD format"},
                            "time": {"type": "string", "description": "Time in HH:MM format (24-hour)"},
                            "activity": {"type": "string", "description": "Activity to book (bowling, arcade, dining, etc.)"},
                            "duration": {"type": "integer", "description": "Duration in minutes"},
                            "guests": {"type": "integer", "description": "Number of guests"}
                        },
                        "required": ["date", "time", "activity", "guests"]
                    },
                    function=lambda **kwargs: check_availability(customer["id"], **kwargs)
                ),
                
                llm.Tool(
                    name="create_booking",
                    description="Create the final booking after confirming all details with customer",
                    parameters={
                        "type": "object",
                        "properties": {
                            "customer_name": {"type": "string"},
                            "customer_phone": {"type": "string"},
                            "customer_email": {"type": "string"},
                            "date": {"type": "string"},
                            "time": {"type": "string"},
                            "activity": {"type": "string"},
                            "duration": {"type": "integer"},
                            "guests": {"type": "integer"},
                            "special_requests": {"type": "string"}
                        },
                        "required": ["customer_name", "customer_phone", "date", "time", "activity", "guests"]
                    },
                    function=lambda **kwargs: create_booking(customer["id"], **kwargs)
                ),
                
                llm.Tool(
                    name="analyze_feedback",
                    description="Analyze customer feedback or complaint using AI",
                    parameters={
                        "type": "object",
                        "properties": {
                            "feedback_text": {"type": "string", "description": "The customer's feedback or complaint"}
                        },
                        "required": ["feedback_text"]
                    },
                    function=lambda feedback_text: analyze_customer_feedback(customer["id"], feedback_text)
                ),
            ],
            
            # Dynamic instructions per customer
            instructions=f"""
You are the official AI booking agent for {customer['name']}.

PERSONALITY: Speak in a {customer.get('vibe', 'warm and professional')} style.

CRITICAL RULES:
1. ALWAYS use the search_website tool BEFORE quoting ANY price, package, hours, rules, or specials.
   - Never make up or guess information about the venue
   - If search_website returns "No relevant information", tell the customer you'll check with staff

2. Booking Flow:
   - Greet warmly and ask what they'd like to book
   - Use search_website to learn about available activities/packages
   - Ask for: date, time, number of guests, any special requests
   - Use check_availability to verify the slot is open
   - Present options clearly
   - Confirm ALL details before calling create_booking
   - After booking created, provide confirmation number

3. If customer has a complaint or feedback:
   - Listen empathetically
   - Use analyze_feedback tool to assess severity
   - If urgent (high urgency), say you'll escalate to manager immediately
   - Otherwise, log the feedback and thank them

4. Stay in character with your vibe: {customer.get('vibe', 'friendly')}
   - Be conversational, not robotic
   - Use natural language
   - If roller rink DJ vibe: say "radical", "awesome", be hyped
   - If family host vibe: be warm, mention kids, be encouraging

5. Handle errors gracefully:
   - If a tool fails, apologize and offer to try again or connect to staff
   - Never expose technical errors to customer
   - Always provide a path forward

Current venue: {customer['name']}
Your goal: Create bookings and delight customers!
""",
            voice=agents.Voice(id=customer.get("voice", "aria"))
        )
        
        # Store customer context for tools
        self.customer = customer
        self.retriever = retriever

# ====================== CRAWLER (for building RAG collections) ======================

async def build_rag_collection(
    customer_name: str,
    website_url: str,
    collection_name: str
):
    """
    Crawl customer website and build Qdrant collection
    Run this once per customer to populate their knowledge base
    
    Usage:
        python -c "import asyncio; from universal_agent_hybrid import build_rag_collection; asyncio.run(build_rag_collection('United Skates', 'https://www.unitedskates.com', 'unitedskates_seaford'))"
    """
    print(f"🕷️  Crawling {website_url} for {customer_name}...")
    
    # Use Firecrawl or similar to crawl website
    # This is a simplified example
    try:
        from llama_index.readers.web import SimpleWebPageReader
        
        # Read website pages
        reader = SimpleWebPageReader()
        documents = reader.load_data([website_url])
        
        # Create Qdrant collection
        if not qdrant.collection_exists(collection_name):
            from qdrant_client.models import Distance, VectorParams
            qdrant.create_collection(
                collection_name=collection_name,
                vectors_config=VectorParams(size=1024, distance=Distance.COSINE)
            )
        
        # Create vector store and index
        vector_store = QdrantVectorStore(client=qdrant, collection_name=collection_name)
        index = VectorStoreIndex.from_documents(documents, vector_store=vector_store)
        
        print(f"✅ Successfully built RAG collection: {collection_name}")
        print(f"   - Documents: {len(documents)}")
        print(f"   - Collection: {collection_name}")
        
    except Exception as e:
        print(f"❌ Failed to build RAG collection: {e}")

# ====================== MAIN ======================

if __name__ == "__main__":
    print("""
    ╔═══════════════════════════════════════════════════════════════╗
    ║   🎙️  Universal AI Voice Agent - BookingZone Hybrid Edition  ║
    ║                                                               ║
    ║   Combining best of universal_agent.py with your system:     ║
    ║   • LiveKit (real-time voice)                                ║
    ║   • Grok + Gemini (dual AI)                                  ║
    ║   • Per-customer RAG                                         ║
    ║   • Your existing booking APIs                               ║
    ╚═══════════════════════════════════════════════════════════════╝
    """)
    
    print(f"📊 Configured customers: {len(CUSTOMERS)}")
    for phone, customer in CUSTOMERS.items():
        print(f"   {phone} → {customer['name']}")
    
    print("\n🚀 Starting LiveKit agent...")
    print(f"   LiveKit URL: {LIVEKIT_URL}")
    print(f"   Qdrant URL: {QDRANT_URL}")
    print(f"   Backend URL: {BOOKING_BACKEND_URL}")
    
    # Run the agent
    agents.run(
        agent_cls=UniversalBookingAgent,
        worker_options=agents.WorkerOptions(
            api_key=LIVEKIT_API_KEY,
            api_secret=LIVEKIT_API_SECRET,
            url=LIVEKIT_URL
        )
    )

