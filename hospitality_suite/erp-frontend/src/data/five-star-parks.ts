/**
 * Five Star Parks & Attractions
 * Real data from fivestarparks.com
 * Updated: November 20, 2025
 */

export interface FiveStarBrand {
  name: string;
  description: string;
  logo_url: string;
  primary_color: string;
  locations: FiveStarLocation[];
}

export interface FiveStarLocation {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  website: string;
}

export interface AttractionPrice {
  name: string;
  price: number | string;
  description?: string;
}

export const FIVE_STAR_BRANDS: FiveStarBrand[] = [
  {
    name: "Fun Land",
    description: "Family entertainment with laser tag, mini golf, arcade, and go-karts",
    logo_url: "/images/brands/funland-logo.png",
    primary_color: "#FF6B35",
    locations: [
      {
        name: "Fun Land Fredericksburg",
        address: "1351 Central Park Blvd.",
        city: "Fredericksburg",
        state: "VA",
        zip: "22401",
        phone: "(540) 371-8337",
        website: "https://www.visitfunland.com/fredericksburg"
      },
      {
        name: "Fun Land Fairfax",
        address: "5111 Westfields Blvd.",
        city: "Centerville",
        state: "VA",
        zip: "20120",
        phone: "(703) 815-1211",
        website: "https://www.visitfunland.com/fairfax"
      }
    ]
  },
  {
    name: "Scene75",
    description: "America's largest indoor entertainment center with 135,000+ sq ft",
    logo_url: "/images/brands/scene75-logo.png",
    primary_color: "#E31837",
    locations: [
      {
        name: "Scene75 Chicago",
        address: "460 S Weber Rd",
        city: "Romeoville",
        state: "IL",
        zip: "60446",
        phone: "(815) 463-0875",
        website: "https://www.scene75.com/chicago"
      },
      {
        name: "Scene75 Cincinnati",
        address: "876 OH-28",
        city: "Milford",
        state: "OH",
        zip: "45150",
        phone: "(513) 965-5995",
        website: "https://www.scene75.com/cincinnati"
      },
      {
        name: "Scene75 Cleveland",
        address: "3688 Center Rd.",
        city: "Brunswick",
        state: "OH",
        zip: "44212",
        phone: "(330) 273-7575",
        website: "https://www.scene75.com/cleveland"
      },
      {
        name: "Scene75 Columbus",
        address: "5033 Tuttle Crossing Blvd",
        city: "Dublin",
        state: "OH",
        zip: "43016",
        phone: "(614) 734-0375",
        website: "https://www.scene75.com/columbus"
      },
      {
        name: "Scene75 Dayton",
        address: "6196 Poe Ave",
        city: "Dayton",
        state: "OH",
        zip: "45414",
        phone: "(937) 264-0775",
        website: "https://www.scene75.com/dayton"
      }
    ]
  },
  {
    name: "Malibu Jack's",
    description: "Family fun center featuring go-karts, laser tag, mini golf, and arcade",
    logo_url: "/images/brands/malibujacks-logo.png",
    primary_color: "#00A0E3",
    locations: [
      {
        name: "Malibu Jack's Lafayette",
        address: "2415 Sagamore Parkway South Ste 1980",
        city: "Lafayette",
        state: "IN",
        zip: "47905",
        phone: "(765) 446-5225",
        website: "https://www.malibujacks.net/lafayette"
      },
      {
        name: "Malibu Jack's Ashland",
        address: "10699 US-60 W",
        city: "Ashland",
        state: "KY",
        zip: "41102",
        phone: "(606) 929-7529",
        website: "https://www.malibujacks.net/ashland"
      },
      {
        name: "Malibu Jack's Lexington",
        address: "2520 Nicholasville Rd",
        city: "Lexington",
        state: "KY",
        zip: "40503",
        phone: "(859) 266-5225",
        website: "https://www.malibujacks.net/lexington"
      },
      {
        name: "Malibu Jack's Louisville",
        address: "1915 S Hurstbourne Pkwy",
        city: "Louisville",
        state: "KY",
        zip: "40220",
        phone: "(502) 412-8070",
        website: "https://www.malibujacks.net/louisville"
      }
    ]
  },
  {
    name: "Celebration Station",
    description: "Family entertainment center with arcade, go-karts, laser tag, and mini golf",
    logo_url: "/images/brands/celebration-logo.png",
    primary_color: "#FFC20E",
    locations: [
      {
        name: "Celebration Station Clearwater",
        address: "24546 US 19 North",
        city: "Clearwater",
        state: "FL",
        zip: "33763",
        phone: "(727) 791-1799",
        website: "https://www.celebrationstation.com/clearwater"
      },
      {
        name: "Celebration Station Baton Rouge",
        address: "10111 Gwenadele Ave",
        city: "Baton Rouge",
        state: "LA",
        zip: "70816",
        phone: "(225) 819-2985",
        website: "https://www.celebrationstation.com/baton-rouge"
      },
      {
        name: "Celebration Station Greensboro",
        address: "4315 Big Tree Way",
        city: "Greensboro",
        state: "NC",
        zip: "27409",
        phone: "(336) 316-0606",
        website: "https://www.celebrationstation.com/greensboro"
      },
      {
        name: "Celebration Station Oklahoma City",
        address: "509 Westline Dr",
        city: "Oklahoma City",
        state: "OK",
        zip: "73108",
        phone: "(405) 947-7777",
        website: "https://www.celebrationstation.com/oklahoma-city"
      },
      {
        name: "Celebration Station Mesquite",
        address: "4040 Towne Crossing Boulevard",
        city: "Mesquite",
        state: "TX",
        zip: "75150",
        phone: "(972) 279-7888",
        website: "https://www.celebrationstation.com/mesquite"
      }
    ]
  },
  {
    name: "The Track Family Fun Parks",
    description: "Branson's original go-kart attraction with thrill rides and arcades",
    logo_url: "/images/brands/track-logo.png",
    primary_color: "#D32F2F",
    locations: [
      {
        name: "The Track #1",
        address: "3525 W 76 Country Blvd",
        city: "Branson",
        state: "MO",
        zip: "65616",
        phone: "(417) 334-1612",
        website: "https://www.bransontracks.com"
      },
      {
        name: "The Track #2",
        address: "3345 W 76 Country Blvd",
        city: "Branson",
        state: "MO",
        zip: "65616",
        phone: "(417) 334-1617",
        website: "https://www.bransontracks.com"
      },
      {
        name: "The Track #3",
        address: "2505 W 76 Country Blvd",
        city: "Branson",
        state: "MO",
        zip: "65616",
        phone: "(417) 334-1619",
        website: "https://www.bransontracks.com"
      }
    ]
  },
  {
    name: "Craig's Cruisers",
    description: "Michigan's premier family fun centers with indoor and outdoor attractions",
    logo_url: "/images/brands/craigs-logo.png",
    primary_color: "#00B4D8",
    locations: [
      {
        name: "Craig's Cruisers Grand Rapids",
        address: "5730 Clyde Park Ave SW",
        city: "Wyoming",
        state: "MI",
        zip: "49509",
        phone: "(616) 532-7500",
        website: "https://www.craigscruisers.com/grand-rapids"
      },
      {
        name: "Craig's Cruisers Holland",
        address: "651 Chicago Dr",
        city: "Holland",
        state: "MI",
        zip: "49423",
        phone: "(616) 786-7229",
        website: "https://www.craigscruisers.com/holland"
      },
      {
        name: "Craig's Cruisers Muskegon",
        address: "1551 Pontaluna Rd",
        city: "Norton Shores",
        state: "MI",
        zip: "49444",
        phone: "(231) 798-8888",
        website: "https://www.craigscruisers.com/muskegon"
      }
    ]
  },
  {
    name: "Xtreme Racing",
    description: "High-speed racing experience with state-of-the-art electric karts",
    logo_url: "/images/brands/xtreme-logo.png",
    primary_color: "#FF1744",
    locations: [
      {
        name: "Xtreme Racing Branson",
        address: "3600 W 76 Country Blvd",
        city: "Branson",
        state: "MO",
        zip: "65616",
        phone: "(417) 334-5700",
        website: "https://www.xtremeracing.com/branson"
      },
      {
        name: "Xtreme Racing Pigeon Forge",
        address: "2750 Parkway",
        city: "Pigeon Forge",
        state: "TN",
        zip: "37863",
        phone: "(865) 366-5700",
        website: "https://www.xtremeracing.com/pigeon-forge"
      }
    ]
  }
];

export const CARD_TYPES = [
  {
    name: "Standard Play Card",
    code: "STANDARD",
    price: 0,
    bonus_percentage: 0,
    color: "#718096",
    description: "Perfect for casual visits. No membership fee.",
    benefits: [
      "Valid at all Five Star Parks locations",
      "Never expires",
      "Reloadable"
    ]
  },
  {
    name: "VIP Power Card",
    code: "VIP",
    price: 29.99,
    bonus_percentage: 10,
    color: "#805AD5",
    description: "Annual membership with 10% bonus on every reload",
    benefits: [
      "10% bonus credits on all reloads",
      "Valid at all Five Star Parks locations",
      "Birthday bonus: $10 free credits",
      "Priority lane access",
      "Exclusive member events"
    ]
  },
  {
    name: "Gold Elite Card",
    code: "GOLD",
    price: 99.99,
    bonus_percentage: 20,
    color: "#F6AD55",
    description: "Premium annual membership with maximum benefits",
    benefits: [
      "20% bonus credits on all reloads",
      "Valid at all Five Star Parks locations",
      "Birthday bonus: $25 free credits",
      "Priority lane access at all attractions",
      "Free guest passes (4 per year)",
      "Exclusive member events",
      "10% off food and beverages"
    ]
  },
  {
    name: "Youth Card",
    code: "YOUTH",
    price: 0,
    bonus_percentage: 5,
    color: "#4FD1C5",
    description: "For guests 12 and under. Includes parental controls.",
    benefits: [
      "5% bonus on reloads",
      "Parent-controlled spending limits",
      "Age-appropriate attraction access",
      "Valid at all Five Star Parks locations"
    ]
  },
  {
    name: "Group/Party Card",
    code: "GROUP",
    price: 0,
    bonus_percentage: 15,
    color: "#F687B3",
    description: "Perfect for birthday parties and group events",
    benefits: [
      "15% bonus on reloads of $100+",
      "Shared balance for groups",
      "Party host receives extra 10% bonus",
      "Valid at all Five Star Parks locations"
    ]
  }
];

export const TOPUP_PACKAGES = [
  {
    name: "$25 Value Card",
    amount: 25,
    bonus: 5,
    total: 30,
    badge: "POPULAR",
    badge_color: "#48BB78",
    savings: "20%"
  },
  {
    name: "$50 Value Card",
    amount: 50,
    bonus: 15,
    total: 65,
    badge: "BEST VALUE",
    badge_color: "#ED8936",
    savings: "30%"
  },
  {
    name: "$75 Value Card",
    amount: 75,
    bonus: 25,
    total: 100,
    badge: "GREAT DEAL",
    badge_color: "#667EEA",
    savings: "33%"
  },
  {
    name: "$100 Value Card",
    amount: 100,
    bonus: 40,
    total: 140,
    badge: "PREMIUM",
    badge_color: "#9F7AEA",
    savings: "40%"
  },
  {
    name: "$200 Value Card",
    amount: 200,
    bonus: 100,
    total: 300,
    badge: "ULTIMATE",
    badge_color: "#F56565",
    savings: "50%"
  }
];

export const ATTRACTION_PRICES: AttractionPrice[] = [
  { name: "Go-Karts (Single Race)", price: 11.00 },
  { name: "Go-Karts (2 Races)", price: 20.00, description: "Save $2" },
  { name: "Go-Karts (3 Races)", price: 28.00, description: "Save $5" },
  { name: "Mini Golf (Ages 5+)", price: 12.00 },
  { name: "Mini Golf (Ages 4 & Under)", price: 10.00 },
  { name: "Mini Golf (Ages 64+)", price: 10.00 },
  { name: "Laser Tag (Single Game)", price: 10.00 },
  { name: "Laser Tag (3 Games)", price: 25.00, description: "Save $5" },
  { name: "Bumper Boats", price: 8.00 },
  { name: "Bumper Cars", price: 8.00 },
  { name: "Climbing Wall", price: 8.00 },
  { name: "Zip Line", price: 10.00 },
  { name: "Arcade Games", price: "1.00-4.00", description: "Per game" },
  { name: "VR Experiences", price: 10.00 },
  { name: "Batting Cages", price: 3.00, description: "15 pitches" },
  { name: "Rock Climbing", price: 12.00 },
  { name: "Sky Trail Ropes Course", price: 15.00 }
];

export const STATS = {
  total_locations: FIVE_STAR_BRANDS.reduce((sum, brand) => sum + brand.locations.length, 0),
  total_brands: FIVE_STAR_BRANDS.length,
  states_covered: Array.from(new Set(
    FIVE_STAR_BRANDS.flatMap(brand => brand.locations.map(loc => loc.state))
  )).sort()
};

// Helper functions
export function getBrandByName(name: string): FiveStarBrand | undefined {
  return FIVE_STAR_BRANDS.find(brand => brand.name === name);
}

export function getLocationsByState(state: string): FiveStarLocation[] {
  return FIVE_STAR_BRANDS.flatMap(brand => 
    brand.locations.filter(loc => loc.state === state)
  );
}

export function getAllLocations(): FiveStarLocation[] {
  return FIVE_STAR_BRANDS.flatMap(brand => brand.locations);
}

export function getCardTypeByCode(code: string) {
  return CARD_TYPES.find(type => type.code === code);
}

export function calculateBonus(amount: number, cardType: string): number {
  const type = getCardTypeByCode(cardType);
  if (!type) return 0;
  return amount * (type.bonus_percentage / 100);
}







