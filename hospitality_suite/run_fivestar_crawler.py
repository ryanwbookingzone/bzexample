"""
Run Five Star Parks crawler for all locations
Usage: python run_fivestar_crawler.py
"""

import asyncio
from enhanced_location_crawler import crawl_and_store_location


async def main():
    """Crawl all Five Star Parks locations"""
    
    print("=" * 60)
    print("🚀 FIVE STAR PARKS CRAWLER")
    print("=" * 60)
    
    # NOTE: Update these URLs with actual Five Star Parks location URLs
    # You may need to visit fivestarparks.com first to find all location pages
    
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
        {
            "name": "Five Star Parks - Las Vegas",
            "url": "https://www.fivestarparks.com/las-vegas",
            "collection": "fivestar_vegas"
        },
        {
            "name": "Five Star Parks - Myrtle Beach",
            "url": "https://www.fivestarparks.com/myrtle-beach",
            "collection": "fivestar_myrtlebeach"
        },
        {
            "name": "Five Star Parks - Branson",
            "url": "https://www.fivestarparks.com/branson",
            "collection": "fivestar_branson"
        },
        # Add more locations as discovered
    ]
    
    total_locations = len(locations)
    
    for idx, loc in enumerate(locations, 1):
        print(f"\n{'=' * 60}")
        print(f"📍 LOCATION {idx}/{total_locations}: {loc['name']}")
        print(f"{'=' * 60}")
        
        try:
            await crawl_and_store_location(
                venue_name=loc["name"],
                website_url=loc["url"],
                collection_name=loc["collection"],
                max_pages=50  # Adjust as needed
            )
            
            print(f"✅ {loc['name']} complete!")
            
        except Exception as e:
            print(f"❌ Error crawling {loc['name']}: {e}")
            continue
        
        # Be polite - pause between crawls
        if idx < total_locations:
            print(f"\n⏸️  Pausing 5 seconds before next location...")
            await asyncio.sleep(5)
    
    print(f"\n{'=' * 60}")
    print(f"🎉 ALL LOCATIONS CRAWLED!")
    print(f"{'=' * 60}")
    print(f"\n📊 SUMMARY:")
    print(f"   Total locations: {total_locations}")
    print(f"   Structured data: Supabase → ai_agent_knowledge table")
    print(f"   RAG embeddings: Qdrant → {total_locations} collections")
    print(f"\n💡 NEXT STEPS:")
    print(f"   1. Verify data in Supabase: SELECT * FROM ai_agent_knowledge;")
    print(f"   2. Test AI agent with questions like:")
    print(f"      - 'What are the hours for Tampa?'")
    print(f"      - 'Does Orlando have wifi?'")
    print(f"      - 'What's the phone number for Las Vegas?'")
    print(f"   3. Update voice agent to use get_location_info() function")


if __name__ == "__main__":
    asyncio.run(main())









