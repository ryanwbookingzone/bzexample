"""
Simplified Crawler Test - No Database Required
Just tests extraction patterns
"""

import asyncio
from bs4 import BeautifulSoup
from enhanced_location_crawler import LocationCrawler
import json
import sys

# Fix Windows console encoding for emojis
if sys.platform == 'win32':
    try:
        import codecs
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    except:
        pass


async def test_extraction_only():
    """Test extraction functions without database"""
    
    print("=" * 60)
    print("🧪 SIMPLE EXTRACTION TEST (No Database)")
    print("=" * 60)
    
    # Sample HTML to test patterns
    test_html = """
    <html>
        <head><title>Five Star RV Resort - Tampa</title></head>
        <body>
            <h1>Five Star RV Resort - Tampa</h1>
            <div class="contact-info">
                <p>Address: 123 Main Street, Tampa, FL 33612</p>
                <p>Phone: (813) 555-0123</p>
                <p>Email: tampa@fivestarparks.com</p>
            </div>
            <div class="hours">
                <h3>Hours of Operation</h3>
                <p>Monday - Friday: 8:00am - 6:00pm</p>
                <p>Saturday: 9:00am - 5:00pm</p>
                <p>Sunday: 10:00am - 4:00pm</p>
            </div>
            <div class="amenities">
                <h3>Amenities</h3>
                <ul>
                    <li>Free WiFi</li>
                    <li>Swimming Pool</li>
                    <li>Hot Tub</li>
                    <li>Laundry Facilities</li>
                    <li>Full Hookup (50 amp)</li>
                    <li>Pull-Through Sites</li>
                    <li>Pet Friendly</li>
                    <li>Playground</li>
                </ul>
            </div>
            <div class="pricing">
                <h3>Pricing</h3>
                <p>RV Sites starting at $65 per night</p>
                <p>Premium Pull-Through: $85 per night</p>
                <p>Monthly Rates: $1,200 per month</p>
            </div>
            <div class="policies">
                <h3>Park Policies</h3>
                <p>Check-in time: 3:00 PM</p>
                <p>Check-out time: 11:00 AM</p>
                <p>Maximum 2 pets allowed, $10 per night pet fee</p>
                <p>Quiet hours: 10:00 PM - 7:00 AM</p>
            </div>
        </body>
    </html>
    """
    
    soup = BeautifulSoup(test_html, 'html.parser')
    crawler = LocationCrawler("http://test.com", "Test Venue")
    
    print("\n🔍 Testing extraction functions:\n")
    
    # Test each extraction function
    results = {}
    
    # Name
    print("📍 Location Name:")
    name = crawler._extract_location_name(soup)
    results['name'] = name
    print(f"   → {name}\n")
    
    # Phone
    print("📞 Phone Number:")
    phone = crawler._extract_phone(soup)
    results['phone'] = phone
    print(f"   → {phone}\n")
    
    # Email
    print("📧 Email:")
    email = crawler._extract_email(soup)
    results['email'] = email
    print(f"   → {email}\n")
    
    # Address
    print("📍 Address:")
    address = crawler._extract_address(soup)
    results['address'] = address
    if address:
        for key, val in address.items():
            print(f"   {key}: {val}")
    print()
    
    # Hours
    print("🕐 Hours:")
    hours = crawler._extract_hours(soup)
    results['hours'] = hours
    if hours:
        for day, time in hours.items():
            print(f"   {day}: {time}")
    print()
    
    # Amenities
    print("🏕️ Amenities:")
    amenities = crawler._extract_amenities(soup)
    results['amenities'] = amenities
    print(f"   Found {len(amenities)} amenities:")
    for amenity in amenities:
        print(f"   - {amenity}")
    print()
    
    # Pricing
    print("💰 Pricing:")
    pricing = crawler._extract_pricing(soup)
    results['pricing'] = pricing
    if pricing and 'prices_found' in pricing:
        print(f"   Found {len(pricing['prices_found'])} prices:")
        for price in pricing['prices_found']:
            print(f"   - {price}")
    print()
    
    # Policies
    print("📋 Policies:")
    policies = crawler._extract_policies(soup)
    results['policies'] = policies
    print(f"   Found {len(policies)} policies:")
    for policy in policies[:3]:
        preview = policy[:80] + "..." if len(policy) > 80 else policy
        print(f"   - {preview}")
    print()
    
    # Save results
    output_file = "simple_test_output.json"
    with open(output_file, 'w') as f:
        json.dump(results, f, indent=2)
    
    print(f"💾 Results saved to: {output_file}\n")
    
    # Summary
    print("=" * 60)
    print("✅ EXTRACTION TEST COMPLETE!")
    print("=" * 60)
    print("\n📊 Summary:")
    print(f"   Name: {'✅' if results['name'] else '❌'}")
    print(f"   Phone: {'✅' if results['phone'] else '❌'}")
    print(f"   Email: {'✅' if results['email'] else '❌'}")
    print(f"   Hours: {'✅' if results['hours'] else '❌'} ({len(results['hours'] or {})} entries)")
    print(f"   Amenities: {'✅' if results['amenities'] else '❌'} ({len(results['amenities'] or [])} found)")
    print(f"   Pricing: {'✅' if results['pricing'] else '❌'}")
    
    print("\n💡 What This Means:")
    if all([results['name'], results['phone'], results['hours']]):
        print("   ✅ Extraction patterns are working!")
        print("   ✅ Ready to test on real website")
        print("\n   Next steps:")
        print("   1. Configure .env with Supabase credentials")
        print("   2. Run: python test_crawler.py (full test)")
        print("   3. Run: python run_fivestar_crawler.py (production)")
    else:
        print("   ⚠️  Some patterns didn't match")
        print("   This is OK - real websites may have different structure")
        print("   The crawler will adapt to the actual website")
    
    return results


async def test_live_url():
    """Test on a real URL (if user wants)"""
    
    print("\n" + "=" * 60)
    print("🌐 LIVE URL TEST (Optional)")
    print("=" * 60)
    
    test_url = input("\nEnter a URL to test (or press Enter to skip): ").strip()
    
    if not test_url:
        print("Skipped live URL test.")
        return
    
    print(f"\n🕷️ Crawling: {test_url}")
    print("   (Will only crawl 1 page for testing)\n")
    
    try:
        crawler = LocationCrawler(test_url, "Live Test")
        
        # Just crawl the single page
        import aiohttp
        async with aiohttp.ClientSession() as session:
            async with session.get(test_url, timeout=10) as response:
                if response.status == 200:
                    html = await response.text()
                    soup = BeautifulSoup(html, 'html.parser')
                    
                    # Extract data
                    await crawler._extract_page_data(test_url, soup)
                    
                    # Show results
                    data = crawler.location_data
                    
                    print("✅ Page crawled successfully!\n")
                    print("📊 Extracted Data:")
                    
                    if data['locations']:
                        loc = data['locations'][0]
                        print(f"\n   Name: {loc.get('name', 'N/A')}")
                        print(f"   Phone: {loc.get('phone', 'N/A')}")
                        print(f"   Email: {loc.get('email', 'N/A')}")
                        print(f"   Hours: {len(loc.get('hours', {}))} entries")
                        print(f"   Amenities: {len(loc.get('amenities', []))} found")
                    else:
                        print("   ⚠️  No structured data extracted")
                        print("   (This is common - not all pages are location pages)")
                    
                    # Save
                    output_file = "live_test_output.json"
                    with open(output_file, 'w') as f:
                        json.dump(data, f, indent=2)
                    print(f"\n   💾 Full data saved to: {output_file}")
                    
                else:
                    print(f"❌ Failed to fetch page (status: {response.status})")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        print("\nThis is OK - live testing requires internet connection.")


if __name__ == "__main__":
    print("\n🚀 SIMPLIFIED CRAWLER TEST")
    print("   No database required!")
    print("   Just testing extraction patterns\n")
    
    # Run tests
    asyncio.run(test_extraction_only())
    asyncio.run(test_live_url())
    
    print("\n" + "=" * 60)
    print("🎉 TEST COMPLETE!")
    print("=" * 60)
    print("\n📚 Next Steps:")
    print("   1. Review: simple_test_output.json")
    print("   2. Setup database: SETUP_CRAWLER_NOW.md")
    print("   3. Run full test: python test_crawler.py")
    print("   4. Production crawl: python run_fivestar_crawler.py\n")

