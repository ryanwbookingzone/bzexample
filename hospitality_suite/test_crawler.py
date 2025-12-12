"""
Test the enhanced crawler on a single page
Usage: python test_crawler.py
"""

import asyncio
from enhanced_location_crawler import LocationCrawler
import json


async def test_single_page():
    """Test crawler on a single page"""
    
    print("=" * 60)
    print("🧪 CRAWLER TEST - Single Page")
    print("=" * 60)
    
    # Test URL (change this to your actual Five Star Parks URL)
    test_url = "https://www.fivestarparks.com/tampa"
    
    print(f"\n📍 Testing URL: {test_url}")
    print("   This will crawl up to 5 pages to test extraction...\n")
    
    try:
        # Create crawler
        crawler = LocationCrawler(test_url, "Five Star Parks Test")
        
        # Crawl just 5 pages for testing
        print("🕷️  Starting crawl...")
        urls = await crawler.crawl_all_pages(max_pages=5)
        
        print(f"\n✅ Crawled {len(urls)} pages:")
        for idx, url in enumerate(urls, 1):
            print(f"   {idx}. {url}")
        
        # Show extracted data
        print(f"\n📊 EXTRACTED DATA:")
        print("=" * 60)
        
        data = crawler.location_data
        
        # Locations found
        print(f"\n📍 Locations Found: {len(data['locations'])}")
        
        if data['locations']:
            for idx, loc in enumerate(data['locations'], 1):
                print(f"\n   LOCATION {idx}:")
                print(f"   Name: {loc.get('name', 'N/A')}")
                print(f"   URL: {loc.get('url', 'N/A')}")
                
                # Address
                if loc.get('address'):
                    print(f"   Address:")
                    addr = loc['address']
                    if isinstance(addr, dict):
                        for key, val in addr.items():
                            if val:
                                print(f"      {key}: {val}")
                
                # Contact
                if loc.get('phone'):
                    print(f"   Phone: {loc['phone']}")
                if loc.get('email'):
                    print(f"   Email: {loc['email']}")
                
                # Hours
                if loc.get('hours'):
                    print(f"   Hours:")
                    for day, time in loc['hours'].items():
                        print(f"      {day}: {time}")
                
                # Amenities
                if loc.get('amenities'):
                    print(f"   Amenities ({len(loc['amenities'])} found):")
                    for amenity in loc['amenities'][:10]:  # Show first 10
                        print(f"      - {amenity}")
                    if len(loc['amenities']) > 10:
                        print(f"      ... and {len(loc['amenities']) - 10} more")
                
                # Pricing
                if loc.get('pricing'):
                    print(f"   Pricing:")
                    if 'prices_found' in loc['pricing']:
                        print(f"      Prices found: {', '.join(loc['pricing']['prices_found'][:5])}")
                
                # Policies
                if loc.get('policies'):
                    print(f"   Policies ({len(loc['policies'])} found):")
                    for policy in loc['policies'][:3]:  # Show first 3
                        preview = policy[:100] + "..." if len(policy) > 100 else policy
                        print(f"      - {preview}")
                
                # Events
                if loc.get('special_events'):
                    print(f"   Special Events ({len(loc['special_events'])} found):")
                    for event in loc['special_events']:
                        print(f"      - {event.get('title', 'N/A')}")
                
                # Social Media
                if loc.get('social_media'):
                    print(f"   Social Media:")
                    for platform, url in loc['social_media'].items():
                        print(f"      {platform}: {url}")
                
                # Coordinates
                if loc.get('map_coordinates'):
                    print(f"   Map Coordinates:")
                    for key, val in loc['map_coordinates'].items():
                        print(f"      {key}: {val}")
        
        else:
            print("   ⚠️  No locations found!")
            print("   This might mean:")
            print("      - The URL structure doesn't match expected patterns")
            print("      - The page is not a location-specific page")
            print("      - The website uses JavaScript (needs Playwright)")
        
        # Global info
        print(f"\n🌍 Global Info:")
        if data['global_info']:
            for key, val in data['global_info'].items():
                print(f"   {key}: {type(val).__name__} ({len(str(val))} chars)")
        else:
            print("   No global info extracted")
        
        # Save to file for inspection
        output_file = "test_crawler_output.json"
        with open(output_file, 'w') as f:
            json.dump(data, f, indent=2)
        
        print(f"\n💾 Full data saved to: {output_file}")
        
        # Recommendations
        print(f"\n💡 NEXT STEPS:")
        print("=" * 60)
        
        if data['locations']:
            print("   ✅ Extraction working! Ready to run full crawl.")
            print("   📝 Review test_crawler_output.json to verify data quality")
            print("   🚀 Run: python run_fivestar_crawler.py")
        else:
            print("   ⚠️  No locations extracted. Consider:")
            print("      1. Verify the URL is correct")
            print("      2. Check if it's a location-specific page")
            print("      3. Review regex patterns in enhanced_location_crawler.py")
            print("      4. Try a different URL (e.g., /tampa, /orlando)")
        
        print("\n   📚 Docs:")
        print("      - Setup: CRAWLER_QUICKSTART.md")
        print("      - Examples: AI_AGENT_CONVERSATION_EXAMPLES.md")
        print("      - Integration: AI_AGENT_KNOWLEDGE_INTEGRATION.md")
    
    except Exception as e:
        print(f"\n❌ ERROR: {e}")
        print(f"\n🔍 Troubleshooting:")
        print("   1. Check internet connection")
        print("   2. Verify URL is accessible")
        print("   3. Install dependencies: pip install -r requirements-crawler.txt")
        import traceback
        print(f"\n📋 Full error:")
        traceback.print_exc()


async def test_extraction_patterns():
    """Test specific extraction functions"""
    
    print("\n" + "=" * 60)
    print("🧪 TESTING EXTRACTION PATTERNS")
    print("=" * 60)
    
    # Test HTML samples
    from bs4 import BeautifulSoup
    
    test_html = """
    <html>
        <body>
            <h1>Five Star RV Resort - Tampa</h1>
            <p>Address: 123 Main St, Tampa, FL 33612</p>
            <p>Phone: (813) 555-0123</p>
            <p>Email: info@fivestar.com</p>
            <div class="hours">
                Monday - Friday: 8am - 5pm<br>
                Saturday: 9am - 4pm
            </div>
            <ul class="amenities">
                <li>Free Wifi</li>
                <li>Pool</li>
                <li>Laundry</li>
            </ul>
            <p>Pricing: $65 per night, $85 premium sites</p>
        </body>
    </html>
    """
    
    soup = BeautifulSoup(test_html, 'html.parser')
    crawler = LocationCrawler("http://test.com", "Test")
    
    # Test extractions
    print("\n🔍 Testing extraction functions:")
    
    name = crawler._extract_location_name(soup)
    print(f"   Name: {name}")
    
    phone = crawler._extract_phone(soup)
    print(f"   Phone: {phone}")
    
    email = crawler._extract_email(soup)
    print(f"   Email: {email}")
    
    hours = crawler._extract_hours(soup)
    print(f"   Hours: {hours}")
    
    amenities = crawler._extract_amenities(soup)
    print(f"   Amenities: {amenities}")
    
    pricing = crawler._extract_pricing(soup)
    print(f"   Pricing: {pricing}")
    
    print("\n✅ Pattern testing complete!")


if __name__ == "__main__":
    print("\n🚀 ENHANCED CRAWLER TEST SUITE\n")
    
    # Run tests
    asyncio.run(test_single_page())
    asyncio.run(test_extraction_patterns())
    
    print("\n" + "=" * 60)
    print("✅ TEST COMPLETE!")
    print("=" * 60)









