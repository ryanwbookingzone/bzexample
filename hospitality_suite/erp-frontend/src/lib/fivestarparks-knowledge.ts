/**
 * Five Star Parks Knowledge Base
 * Comprehensive data about all Five Star Parks brands and locations
 * Used by AI chatbot to answer questions about venues
 */

export interface BrandLocation {
  id: string;
  brand_id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  hours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  features: string[];
  coordinates: null | { lat: number; lng: number };
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  website: string;
  description: string;
  parent_company: string;
  locations: BrandLocation[];
}

export const FIVE_STAR_PARKS_KNOWLEDGE = {
  company: {
    name: "Five Star Parks & Attractions",
    description: "Leading operator of family entertainment centers across the United States",
    total_locations: 26,
    total_brands: 5,
  },
  brands: [
    {
      name: "Malibu Jack's",
      description: "The largest indoor theme park - Go karts, laser tag, mini golf, bowling, roller coaster",
      locations: 5,
      states: ["KY", "IN", "TX"],
      features: ["Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Roller Coaster", "Bounce Area", "Arcade"],
      website: "malibujacks.net",
    },
    {
      name: "Celebration Station",
      description: "Family fun centers with mini golf, go karts, arcade, laser tag",
      locations: 3,
      states: ["TX", "LA", "FL"],
      features: ["Go Karts", "Laser Tag", "Mini Golf", "Bumper Boats", "Rock Climbing", "Arcade"],
      website: "celebrationstation.com",
    },
    {
      name: "Scene75",
      description: "America's largest indoor entertainment center - 200,000+ sq ft",
      locations: 6,
      states: ["OH", "PA", "KY"],
      features: ["Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Escape Rooms", "Ropes Course", "Zip Line", "VR Experiences", "Arcade"],
      website: "scene75.com",
    },
    {
      name: "Andretti Indoor Karting",
      description: "High-end indoor karting, arcade, laser tag, ropes course, sports bar",
      locations: 2,
      states: ["GA", "FL"],
      features: ["Electric Go Karts", "Laser Tag", "Ropes Course", "Arcade", "Sports Bar", "Sky Trail"],
      website: "andrettikarting.com",
    },
    {
      name: "Stars and Strikes",
      description: "Bowling, laser tag, bumper cars, arcade, sports bar",
      locations: 10,
      states: ["GA", "AL", "TX"],
      features: ["Bowling", "Laser Tag", "Bumper Cars", "Arcade", "Sports Bar", "Billiards"],
      website: "starsandstrikes.com",
    },
  ],
  activities: {
    "Go Karts": {
      description: "Indoor electric go-kart racing",
      typical_duration: "8 minutes",
      typical_price: "$9-$10",
      height_requirement: "48 inches to drive alone, 36 inches with adult",
      capacity: "12 racers per session",
    },
    "Laser Tag": {
      description: "Multi-level laser tag arena",
      typical_duration: "12 minutes",
      typical_price: "$9-$10",
      height_requirement: "None",
      capacity: "25 players",
    },
    "Mini Golf": {
      description: "9-hole indoor mini golf course",
      typical_duration: "45 minutes",
      typical_price: "$10-$11",
      height_requirement: "None",
      capacity: "4-6 players per group",
    },
    "Bowling": {
      description: "Modern bowling lanes with automated scoring",
      typical_duration: "60 minutes",
      typical_price: "$25-$30 per lane",
      height_requirement: "None",
      capacity: "6 per lane",
    },
    "Arcade": {
      description: "100+ arcade games with ticket redemption",
      typical_duration: "Unlimited",
      typical_price: "Pay per play or game cards",
      height_requirement: "None",
      capacity: "100+ players",
    },
  },
  food_menu: {
    categories: ["Appetizers", "Entrees", "Pizza", "Desserts", "Beverages"],
    popular_items: [
      { name: "Boardwalk Smash Burger", price: 13.99, category: "Entrees" },
      { name: "West Coast Chicken Tenders", price: 12.99, category: "Entrees" },
      { name: "Island Bites (Pretzel Bites)", price: 8.99, category: "Appetizers" },
      { name: "Boneless Beach Wings", price: 11.99, category: "Appetizers" },
      { name: "Pepperoni Pizza", price: 14.99, category: "Pizza" },
    ],
    special_features: [
      "Self-Pour Beer Wall (21+ with ID)",
      "Full sports bar in most locations",
      "Catering available for parties",
    ],
  },
  party_packages: [
    {
      name: "Birthday Party - Basic",
      price: "$299.99 base + $19.99/child",
      min_guests: 10,
      max_guests: 20,
      duration: "2 hours",
      includes: [
        "Private party room",
        "$15 game card per child",
        "2 attraction rides per child",
        "2 slices of pizza per child",
        "Soft drink for each child",
        "Party host included",
      ],
    },
    {
      name: "Birthday Party - Premium",
      price: "$499.99 base + $29.99/child",
      min_guests: 10,
      max_guests: 25,
      duration: "3 hours",
      includes: [
        "Private party room",
        "$25 game card per child",
        "Unlimited attraction rides",
        "Pizza buffet (3 slices per child)",
        "Birthday cake included",
        "Photo package",
      ],
    },
    {
      name: "Corporate Event",
      price: "$1,999.99 base + $39.99/person",
      min_guests: 25,
      max_guests: 150,
      duration: "4 hours",
      includes: [
        "Private event space with A/V equipment",
        "$30 game card per person",
        "Unlimited attraction access",
        "Buffet dinner",
        "Full beverage service",
        "Team-building activities",
      ],
    },
  ],
};

/**
 * Get AI-friendly knowledge summary for chatbot
 */
export function getFiveStarParksKnowledgeSummary(): string {
  return `
FIVE STAR PARKS & ATTRACTIONS - COMPLETE KNOWLEDGE BASE

🏢 COMPANY:
- Parent company of 5 entertainment brands across 26 locations in 11 states
- Leading operator of family entertainment centers in the United States

🎡 BRANDS WE OWN:
1. Malibu Jack's (5 locations: KY, IN, TX)
   - Indoor theme park with go karts, laser tag, mini golf, bowling, roller coaster
   
2. Celebration Station (3 locations: TX, LA, FL)
   - Family fun centers with go karts, laser tag, mini golf, bumper boats
   
3. Scene75 (6 locations: OH, PA, KY)
   - America's largest indoor entertainment center (200,000+ sq ft)
   - Features escape rooms, ropes course, zip line, VR experiences
   
4. Andretti Indoor Karting (2 locations: GA, FL)
   - High-end indoor karting with electric karts, ropes course, sports bar
   
5. Stars and Strikes (10 locations: GA, AL, TX)
   - Bowling-focused with laser tag, bumper cars, arcade, sports bar

🎮 ACTIVITIES AVAILABLE:
- Go Karts: $9-$10, 8 minutes, 48" height to drive alone
- Laser Tag: $9-$10, 12 minutes, all ages, up to 25 players
- Mini Golf: $10-$11, 45 minutes, 9 holes with waterfall
- Bowling: $25-$30/hour per lane, up to 6 people
- Arcade: 100+ games with ticket redemption prizes
- Roller Coaster: $7-$9, 3 minutes, 42" minimum height
- Escape Rooms: Scene75 locations only
- Ropes Course: Andretti and Scene75 locations

🍔 FOOD & BEVERAGE:
- Full restaurant menu with burgers, pizza, wings, appetizers
- Prices: $7.99-$14.99 for most items
- Self-Pour Beer Wall at most locations (21+ with ID)
- Sports bar atmosphere with TVs and full beverage service

🎉 PARTY PACKAGES:
- Birthday Party Basic: $299.99 + $19.99/child (10-20 guests, 2 hours)
- Birthday Party Premium: $499.99 + $29.99/child (10-25 guests, 3 hours, unlimited rides)
- Corporate Events: $1,999.99 + $39.99/person (25-150 guests, 4 hours)
- Field Trips: $799.99 + $15.99/student (25-100 students)
- Youth Groups: $599.99 + $17.99/youth (20-75 guests)

⏰ TYPICAL HOURS:
- Monday-Thursday: 11:00 AM - 10:00 PM
- Friday: 11:00 AM - 12:00 AM
- Saturday: 10:00 AM - 12:00 AM
- Sunday: 11:00 AM - 9:00 PM

💰 PRICING:
- Weekday activities: $6-$11 each
- Weekend activities: $7-$11 each
- Play cards: $20, $30 (+$5 bonus), $50 (+$15 bonus)
- Unlimited Play Pass: $59.99 (all-day attractions, arcade not included)

USE THIS KNOWLEDGE TO:
- Answer questions about locations, activities, pricing
- Help guests choose the right venue for their needs
- Make booking recommendations
- Suggest party packages
- Compare different brand experiences
`;
}









