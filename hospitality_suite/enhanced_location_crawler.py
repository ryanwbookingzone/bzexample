"""
Enhanced Location Crawler for AI Voice/Chat Agents
Extracts structured + unstructured data from venue websites
Stores in both Supabase (structured queries) and Qdrant (RAG)
"""

import asyncio
import json
import re
from typing import Dict, List, Optional
from datetime import datetime
from bs4 import BeautifulSoup
import aiohttp
from urllib.parse import urljoin, urlparse
from supabase import create_client, Client
import os
from dotenv import load_dotenv

# For RAG embeddings
from llama_index.readers.web import BeautifulSoupWebReader
from llama_index.core import VectorStoreIndex
from llama_index.vector_stores.qdrant import QdrantVectorStore
from llama_index.embeddings.huggingface import HuggingFaceEmbedding
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams

load_dotenv()

# Initialize clients (made optional for testing)
supabase = None
qdrant = None
embeddings = None

# Try to initialize Supabase (optional)
try:
    supabase_url = os.getenv("SUPABASE_URL")
    supabase_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
    if supabase_url and supabase_key:
        supabase = create_client(supabase_url, supabase_key)
except Exception as e:
    print(f"⚠️  Supabase not configured: {e}")
    print("   Crawler will work but won't save to database")

# Try to initialize Qdrant (optional)
try:
    qdrant_url = os.getenv("QDRANT_URL", "http://localhost:6333")
    qdrant = QdrantClient(url=qdrant_url)
    embeddings = HuggingFaceEmbedding(model_name="sentence-transformers/all-MiniLM-L6-v2")
except Exception as e:
    print(f"⚠️  Qdrant not configured: {e}")
    print("   RAG features will be disabled")


class LocationCrawler:
    def __init__(self, base_url: str, venue_name: str):
        self.base_url = base_url
        self.venue_name = venue_name
        self.visited_urls = set()
        self.location_data = {
            "venue_name": venue_name,
            "website": base_url,
            "locations": [],
            "global_info": {},
            "crawled_at": datetime.utcnow().isoformat()
        }
    
    async def crawl_all_pages(self, max_pages: int = 50) -> List[str]:
        """Crawl website and return list of URLs"""
        async with aiohttp.ClientSession() as session:
            await self._crawl_recursive(session, self.base_url, max_pages)
        return list(self.visited_urls)
    
    async def _crawl_recursive(self, session: aiohttp.ClientSession, url: str, max_pages: int):
        """Recursively crawl website"""
        if len(self.visited_urls) >= max_pages or url in self.visited_urls:
            return
        
        # Only crawl pages on same domain
        if not url.startswith(self.base_url):
            return
        
        self.visited_urls.add(url)
        print(f"   Crawling: {url}")
        
        try:
            async with session.get(url, timeout=10) as response:
                if response.status != 200:
                    return
                
                html = await response.text()
                soup = BeautifulSoup(html, 'html.parser')
                
                # Extract data from this page
                await self._extract_page_data(url, soup)
                
                # Find more links
                for link in soup.find_all('a', href=True):
                    next_url = urljoin(url, link['href'])
                    # Only follow internal links
                    if next_url.startswith(self.base_url):
                        await self._crawl_recursive(session, next_url, max_pages)
        
        except Exception as e:
            print(f"   ⚠️  Error crawling {url}: {e}")
    
    async def _extract_page_data(self, url: str, soup: BeautifulSoup):
        """Extract structured data from a page"""
        
        # Detect if this is a location-specific page
        is_location_page = self._is_location_page(url, soup)
        
        if is_location_page:
            location_data = self._extract_location_data(url, soup)
            self.location_data["locations"].append(location_data)
        else:
            # Extract global info (FAQs, policies, etc.)
            self._extract_global_info(url, soup)
    
    def _is_location_page(self, url: str, soup: BeautifulSoup) -> bool:
        """Detect if page is for a specific location"""
        # Common patterns for location pages
        location_indicators = [
            '/tampa', '/orlando', '/vegas', '/locations/',
            'find-us', 'visit-us', 'our-parks'
        ]
        
        url_lower = url.lower()
        return any(indicator in url_lower for indicator in location_indicators)
    
    def _extract_location_data(self, url: str, soup: BeautifulSoup) -> Dict:
        """Extract structured location data"""
        
        location = {
            "url": url,
            "name": self._extract_location_name(soup),
            "address": self._extract_address(soup),
            "phone": self._extract_phone(soup),
            "email": self._extract_email(soup),
            "hours": self._extract_hours(soup),
            "amenities": self._extract_amenities(soup),
            "pricing": self._extract_pricing(soup),
            "policies": self._extract_policies(soup),
            "special_events": self._extract_events(soup),
            "parking_info": self._extract_parking(soup),
            "accessibility": self._extract_accessibility(soup),
            "social_media": self._extract_social_media(soup),
            "images": self._extract_images(soup),
            "map_coordinates": self._extract_coordinates(soup),
        }
        
        return location
    
    def _extract_location_name(self, soup: BeautifulSoup) -> Optional[str]:
        """Extract location name"""
        # Try common patterns
        selectors = ['h1', '.location-name', '.venue-title', 'title']
        for selector in selectors:
            elem = soup.select_one(selector)
            if elem:
                return elem.get_text(strip=True)
        return None
    
    def _extract_address(self, soup: BeautifulSoup) -> Optional[Dict]:
        """Extract address information"""
        address_data = {}
        
        # Look for schema.org markup
        schema_address = soup.find(attrs={"itemtype": "http://schema.org/PostalAddress"})
        if schema_address:
            address_data["street"] = schema_address.find(itemprop="streetAddress")
            address_data["city"] = schema_address.find(itemprop="addressLocality")
            address_data["state"] = schema_address.find(itemprop="addressRegion")
            address_data["zip"] = schema_address.find(itemprop="postalCode")
        
        # Fallback: search for text patterns
        text = soup.get_text()
        
        # Phone number pattern
        phone_match = re.search(r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text)
        if phone_match:
            address_data["found_phone"] = phone_match.group()
        
        # Address pattern (city, state zip)
        address_match = re.search(r'([A-Z][a-zA-Z\s]+),\s*([A-Z]{2})\s+(\d{5})', text)
        if address_match:
            address_data["city"] = address_match.group(1)
            address_data["state"] = address_match.group(2)
            address_data["zip"] = address_match.group(3)
        
        return address_data if address_data else None
    
    def _extract_phone(self, soup: BeautifulSoup) -> Optional[str]:
        """Extract phone number"""
        # Check tel: links
        tel_links = soup.find_all('a', href=re.compile(r'^tel:'))
        if tel_links:
            return tel_links[0]['href'].replace('tel:', '').strip()
        
        # Search text for phone pattern
        text = soup.get_text()
        phone_match = re.search(r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text)
        return phone_match.group() if phone_match else None
    
    def _extract_email(self, soup: BeautifulSoup) -> Optional[str]:
        """Extract email"""
        # Check mailto: links
        mailto_links = soup.find_all('a', href=re.compile(r'^mailto:'))
        if mailto_links:
            return mailto_links[0]['href'].replace('mailto:', '').strip()
        
        # Search text for email pattern
        text = soup.get_text()
        email_match = re.search(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', text)
        return email_match.group() if email_match else None
    
    def _extract_hours(self, soup: BeautifulSoup) -> Optional[Dict]:
        """Extract operating hours"""
        hours = {}
        
        # Look for common hours patterns
        text = soup.get_text()
        
        # Pattern: "Monday - Friday: 9am - 5pm"
        day_patterns = [
            (r'monday\s*-?\s*friday:?\s*([\d:apm\s-]+)', 'weekdays'),
            (r'saturday:?\s*([\d:apm\s-]+)', 'saturday'),
            (r'sunday:?\s*([\d:apm\s-]+)', 'sunday'),
            (r'monday:?\s*([\d:apm\s-]+)', 'monday'),
            (r'tuesday:?\s*([\d:apm\s-]+)', 'tuesday'),
            (r'wednesday:?\s*([\d:apm\s-]+)', 'wednesday'),
            (r'thursday:?\s*([\d:apm\s-]+)', 'thursday'),
            (r'friday:?\s*([\d:apm\s-]+)', 'friday'),
        ]
        
        for pattern, day_name in day_patterns:
            match = re.search(pattern, text.lower())
            if match:
                hours[day_name] = match.group(1).strip()
        
        # Look for schema.org OpeningHours
        schema_hours = soup.find(attrs={"itemprop": "openingHours"})
        if schema_hours:
            hours["schema_hours"] = schema_hours.get_text(strip=True)
        
        return hours if hours else None
    
    def _extract_amenities(self, soup: BeautifulSoup) -> List[str]:
        """Extract amenities/features"""
        amenities = []
        
        # Common amenity keywords
        keywords = [
            'wifi', 'pool', 'spa', 'gym', 'fitness', 'parking',
            'restaurant', 'bar', 'breakfast', 'pet-friendly',
            'playground', 'laundry', 'cable tv', 'full hookup',
            'pull-through', '50 amp', '30 amp', 'dump station',
            'propane', 'store', 'golf', 'fishing', 'hiking'
        ]
        
        text = soup.get_text().lower()
        
        # Look for amenity lists
        amenity_sections = soup.find_all(['ul', 'div'], class_=re.compile(r'amenities|features|facilities'))
        for section in amenity_sections:
            items = section.find_all('li')
            amenities.extend([item.get_text(strip=True) for item in items])
        
        # Keyword search
        for keyword in keywords:
            if keyword in text:
                amenities.append(keyword)
        
        return list(set(amenities))  # Remove duplicates
    
    def _extract_pricing(self, soup: BeautifulSoup) -> Optional[Dict]:
        """Extract pricing information"""
        pricing = {}
        
        text = soup.get_text()
        
        # Look for price patterns ($XX, $XX.XX, $X,XXX)
        price_matches = re.findall(r'\$\d+(?:,\d{3})*(?:\.\d{2})?', text)
        if price_matches:
            pricing["prices_found"] = price_matches[:10]  # Limit to 10
        
        # Look for pricing tables
        tables = soup.find_all('table')
        for table in tables:
            if any(keyword in str(table).lower() for keyword in ['price', 'rate', 'cost', 'fee']):
                pricing["pricing_table_html"] = str(table)[:500]  # Limit length
                break
        
        return pricing if pricing else None
    
    def _extract_policies(self, soup: BeautifulSoup) -> List[str]:
        """Extract policies and rules"""
        policies = []
        
        # Look for policy sections
        policy_keywords = ['policy', 'policies', 'rules', 'regulations', 'cancellation', 'refund']
        
        for keyword in policy_keywords:
            sections = soup.find_all(['div', 'section'], class_=re.compile(keyword, re.I))
            for section in sections:
                policies.append(section.get_text(strip=True)[:500])  # Limit length
        
        return policies
    
    def _extract_events(self, soup: BeautifulSoup) -> List[Dict]:
        """Extract special events"""
        events = []
        
        # Look for event sections
        event_sections = soup.find_all(['div', 'article'], class_=re.compile(r'event|calendar'))
        
        for section in event_sections[:5]:  # Limit to 5 events
            event = {
                "title": section.find(['h2', 'h3', 'h4']),
                "description": section.get_text(strip=True)[:300]
            }
            if event["title"]:
                event["title"] = event["title"].get_text(strip=True)
                events.append(event)
        
        return events
    
    def _extract_parking(self, soup: BeautifulSoup) -> Optional[str]:
        """Extract parking information"""
        text = soup.get_text().lower()
        
        if 'parking' in text:
            # Extract sentence containing 'parking'
            sentences = re.split(r'[.!?]', text)
            for sentence in sentences:
                if 'parking' in sentence:
                    return sentence.strip()[:200]
        
        return None
    
    def _extract_accessibility(self, soup: BeautifulSoup) -> Optional[str]:
        """Extract accessibility information"""
        text = soup.get_text().lower()
        
        keywords = ['accessible', 'wheelchair', 'ada', 'disability', 'handicap']
        
        for keyword in keywords:
            if keyword in text:
                sentences = re.split(r'[.!?]', text)
                for sentence in sentences:
                    if keyword in sentence:
                        return sentence.strip()[:200]
        
        return None
    
    def _extract_social_media(self, soup: BeautifulSoup) -> Dict:
        """Extract social media links"""
        social = {}
        
        social_platforms = {
            'facebook.com': 'facebook',
            'twitter.com': 'twitter',
            'instagram.com': 'instagram',
            'youtube.com': 'youtube',
            'linkedin.com': 'linkedin',
        }
        
        for link in soup.find_all('a', href=True):
            href = link['href']
            for domain, platform in social_platforms.items():
                if domain in href:
                    social[platform] = href
        
        return social
    
    def _extract_images(self, soup: BeautifulSoup) -> List[str]:
        """Extract image URLs"""
        images = []
        
        for img in soup.find_all('img', src=True)[:10]:  # Limit to 10 images
            src = img['src']
            if src.startswith('http'):
                images.append(src)
            else:
                images.append(urljoin(self.base_url, src))
        
        return images
    
    def _extract_coordinates(self, soup: BeautifulSoup) -> Optional[Dict]:
        """Extract map coordinates"""
        coords = {}
        
        # Look for schema.org GeoCoordinates
        lat_elem = soup.find(attrs={"itemprop": "latitude"})
        lng_elem = soup.find(attrs={"itemprop": "longitude"})
        
        if lat_elem and lng_elem:
            coords["lat"] = lat_elem.get('content') or lat_elem.get_text(strip=True)
            coords["lng"] = lng_elem.get('content') or lng_elem.get_text(strip=True)
        
        # Look for Google Maps embed
        iframes = soup.find_all('iframe', src=re.compile(r'google\.com/maps'))
        if iframes:
            coords["google_maps_embed"] = iframes[0]['src']
        
        return coords if coords else None
    
    def _extract_global_info(self, url: str, soup: BeautifulSoup):
        """Extract global info (FAQs, policies, about)"""
        
        # Detect page type
        if 'faq' in url.lower():
            self.location_data["global_info"]["faq"] = self._extract_faq(soup)
        elif 'about' in url.lower():
            self.location_data["global_info"]["about"] = soup.get_text(strip=True)[:1000]
        elif 'contact' in url.lower():
            self.location_data["global_info"]["contact"] = {
                "phone": self._extract_phone(soup),
                "email": self._extract_email(soup),
            }
    
    def _extract_faq(self, soup: BeautifulSoup) -> List[Dict]:
        """Extract FAQ items"""
        faqs = []
        
        # Look for question/answer pairs
        qa_sections = soup.find_all(['div', 'article'], class_=re.compile(r'faq|question'))
        
        for section in qa_sections[:20]:  # Limit to 20 FAQs
            question = section.find(['h3', 'h4', 'strong', 'dt'])
            answer = section.find(['p', 'dd'])
            
            if question and answer:
                faqs.append({
                    "question": question.get_text(strip=True),
                    "answer": answer.get_text(strip=True)[:500]
                })
        
        return faqs


async def crawl_and_store_location(
    venue_name: str,
    website_url: str,
    collection_name: str,
    max_pages: int = 50
):
    """
    Complete crawl: Extract structured data + build RAG collection
    """
    print(f"\n🕷️  Crawling {website_url} for {venue_name}...")
    print(f"   Max pages: {max_pages}")
    
    # Step 1: Crawl and extract structured data
    crawler = LocationCrawler(website_url, venue_name)
    urls = await crawler.crawl_all_pages(max_pages)
    
    print(f"\n✅ Crawled {len(urls)} pages")
    print(f"   Found {len(crawler.location_data['locations'])} locations")
    
    # Step 2: Save structured data to Supabase (if configured)
    if supabase:
        print(f"\n💾 Saving to Supabase...")
        
        try:
            # Save to ai_agent_knowledge table
            result = supabase.table("ai_agent_knowledge").upsert({
                "venue_name": venue_name,
                "website": website_url,
                "collection_name": collection_name,
                "structured_data": crawler.location_data,
                "crawled_at": datetime.utcnow().isoformat(),
            }, on_conflict="venue_name").execute()
            
            print(f"   ✅ Saved to Supabase (ID: {result.data[0]['id'] if result.data else 'N/A'})")
        
        except Exception as e:
            print(f"   ⚠️  Supabase error: {e}")
            print(f"   💡 Make sure ai_agent_knowledge table exists!")
    else:
        print(f"\n⚠️  Supabase not configured - skipping database save")
        print(f"   Data will only be saved to JSON file")
    
    # Step 3: Build RAG collection with Qdrant (if configured)
    if qdrant and embeddings:
        print(f"\n🧠 Building RAG collection...")
        
        try:
            # Use BeautifulSoup reader for RAG
            reader = BeautifulSoupWebReader()
            documents = reader.load_data(urls=list(urls))
            
            print(f"   Loaded {len(documents)} documents")
            
            # Create Qdrant collection
            if not qdrant.collection_exists(collection_name):
                qdrant.create_collection(
                    collection_name=collection_name,
                    vectors_config=VectorParams(
                        size=384,  # all-MiniLM-L6-v2 dimension
                        distance=Distance.COSINE
                    )
                )
                print(f"   Created collection: {collection_name}")
            
            # Create embeddings
            vector_store = QdrantVectorStore(client=qdrant, collection_name=collection_name)
            index = VectorStoreIndex.from_documents(
                documents,
                vector_store=vector_store,
                embed_model=embeddings
            )
            
            print(f"   ✅ RAG collection built: {collection_name}")
            print(f"      Documents: {len(documents)}")
            print(f"      Embeddings: sentence-transformers (all-MiniLM-L6-v2)")
            print(f"      Vector DB: Qdrant")
        
        except Exception as e:
            print(f"   ⚠️  RAG error: {e}")
    else:
        print(f"\n⚠️  Qdrant not configured - skipping RAG indexing")
        print(f"   Only structured data extraction will work")
    
    # Step 4: Print summary
    print(f"\n📊 EXTRACTION SUMMARY")
    print(f"   Venue: {venue_name}")
    print(f"   Pages crawled: {len(urls)}")
    print(f"   Locations found: {len(crawler.location_data['locations'])}")
    
    for loc in crawler.location_data['locations']:
        print(f"\n   📍 {loc.get('name', 'Unnamed Location')}")
        if loc.get('address'):
            print(f"      Address: {loc['address']}")
        if loc.get('phone'):
            print(f"      Phone: {loc['phone']}")
        if loc.get('hours'):
            print(f"      Hours: {loc['hours']}")
        if loc.get('amenities'):
            print(f"      Amenities: {len(loc['amenities'])} found")
    
    print(f"\n✅ COMPLETE!")
    if supabase:
        print(f"   Structured data: Supabase → ai_agent_knowledge table")
    if qdrant:
        print(f"   RAG embeddings: Qdrant → {collection_name} collection")
    print(f"   AI agents can now answer questions about hours, amenities, etc!")
    
    # Save to JSON file as backup
    import json
    json_file = f"{collection_name}_data.json"
    with open(json_file, 'w') as f:
        json.dump(crawler.location_data, f, indent=2)
    print(f"   📄 Also saved to: {json_file}")


# ====================== MAIN ======================

async def main():
    """Crawl all Five Star Parks locations"""
    
    # Five Star Parks locations (add more as needed)
    locations = [
        {
            "name": "Five Star Parks - Tampa",
            "url": "https://www.fivestarparks.com/tampa",
            "collection": "fivestar_tampa"
        },
        {
            "name": "Five Star Parks - Orlando",
            "url": "https://www.fivestarparks.com/orlando",
            "collection": "fivestar_orlando"
        },
        # Add more locations here
    ]
    
    for loc in locations:
        await crawl_and_store_location(
            venue_name=loc["name"],
            website_url=loc["url"],
            collection_name=loc["collection"],
            max_pages=50
        )
        
        # Pause between crawls to be polite
        await asyncio.sleep(2)
    
    print(f"\n🎉 ALL LOCATIONS CRAWLED!")


if __name__ == "__main__":
    asyncio.run(main())

