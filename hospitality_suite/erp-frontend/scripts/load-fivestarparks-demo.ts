/**
 * Five Star Parks Demo Data Loader
 * 
 * This script loads real data crawled from fivestarparks.com (Malibu Jack's)
 * into the application for demo purposes.
 * 
 * Data includes:
 * - 35+ menu items from Jack's Snacks restaurant
 * - 11 attractions (Go Karts, Laser Tag, Bowling, etc.)
 * - 6 party packages (Birthday, Corporate, Field Trips, etc.)
 * - Venue information for 5 locations
 * 
 * Source: https://www.malibujacks.net
 * Crawled: January 2025
 */

import fs from 'fs';
import path from 'path';

interface FiveStarParksData {
  venue: {
    name: string;
    parent_company: string;
    description: string;
    locations: Array<{
      name: string;
      address: string;
    }>;
  };
  food_menu: {
    categories: Array<{
      id: string;
      name: string;
      items: Array<any>;
    }>;
  };
  attractions: Array<any>;
  party_packages: Array<any>;
  play_card_packages: Array<any>;
}

async function loadFiveStarParksData() {
  console.log('🎢 Loading Five Star Parks (Malibu Jack\'s) Demo Data...\n');

  // Load the JSON data
  const dataPath = path.join(process.cwd(), 'public', 'data', 'fivestarparks-demo-data.json');
  const rawData = fs.readFileSync(dataPath, 'utf-8');
  const data: FiveStarParksData = JSON.parse(rawData);

  console.log('📍 Venue Information:');
  console.log(`   Name: ${data.venue.name}`);
  console.log(`   Parent: ${data.venue.parent_company}`);
  console.log(`   Locations: ${data.venue.locations.length}`);

  console.log('\n🍕 Food Menu:');
  let totalFoodItems = 0;
  data.food_menu.categories.forEach(category => {
    console.log(`   ${category.name}: ${category.items.length} items`);
    totalFoodItems += category.items.length;
  });
  console.log(`   Total: ${totalFoodItems} menu items`);

  console.log('\n🎡 Attractions:');
  console.log(`   Total: ${data.attractions.length} attractions`);
  data.attractions.forEach(attraction => {
    console.log(`   - ${attraction.name}: $${attraction.pricing.weekday}-$${attraction.pricing.weekend}`);
  });

  console.log('\n🎉 Party Packages:');
  console.log(`   Total: ${data.party_packages.length} packages`);
  data.party_packages.forEach(pkg => {
    console.log(`   - ${pkg.name}: Starting at $${pkg.pricing.basePrice}`);
  });

  console.log('\n💳 Play Card Packages:');
  console.log(`   Total: ${data.play_card_packages.length} packages`);

  console.log('\n✅ Demo data loaded successfully!');
  console.log('\n📝 Next Steps:');
  console.log('   1. Restart dev server: npm run dev');
  console.log('   2. Navigate to: http://localhost:3000/experience-builder');
  console.log('   3. Browse the full POS section with real Five Star Parks data');
  console.log('   4. Book attractions and add food items to cart');
  console.log('   5. Show the unified cart with all bookings\n');

  return data;
}

// Run the loader
loadFiveStarParksData().catch(console.error);









