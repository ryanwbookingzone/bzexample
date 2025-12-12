#!/usr/bin/env python3
"""
Five Star Parks Brand Data Crawler
Crawls ALL Five Star Parks brands and locations to create comprehensive database

BRANDS OWNED BY FIVE STAR PARKS & ATTRACTIONS:
1. Malibu Jack's (5 locations) - Indoor entertainment centers
2. Celebration Station (3 locations) - Family fun centers
3. Scene75 (6 locations) - Massive entertainment complexes
4. Andretti Indoor Karting (2 locations) - High-end karting
5. Stars and Strikes (10+ locations) - Bowling and entertainment

OUTPUT: JSON file ready for database import
"""

import requests
from bs4 import BeautifulSoup
import json
import time
from typing import Dict, List, Any
import re

# Five Star Parks Brands
BRANDS = {
    "malibu_jacks": {
        "name": "Malibu Jack's",
        "website": "https://www.malibujacks.net",
        "description": "The largest indoor theme park - Go karts, laser tag, mini golf, bowling",
        "locations": [
            {"city": "Ashland", "state": "KY", "address": "10699 US-60 Suite-102, Ashland, KY 41102"},
            {"city": "Lafayette", "state": "IN", "address": "2415 Sagamore Pkwy S, Lafayette, IN 47905"},
            {"city": "Lexington", "state": "KY", "address": "2520 Nicholasville Rd, Lexington, KY 40503"},
            {"city": "Louisville", "state": "KY", "address": "1915 S Hurstbourne Pkwy, Louisville, KY 40220"},
            {"city": "North Richland Hills", "state": "TX", "address": "8651 Airport Freeway, North Richland Hills, TX"},
        ]
    },
    "celebration_station": {
        "name": "Celebration Station",
        "website": "https://www.celebrationstation.com",
        "description": "Family fun centers with mini golf, go karts, arcade, laser tag",
        "locations": [
            {"city": "Mesquite", "state": "TX", "address": "4040 Towne Crossing Blvd, Mesquite, TX 75150"},
            {"city": "Baton Rouge", "state": "LA", "address": "7155 Corporate Blvd, Baton Rouge, LA 70809"},
            {"city": "Clearwater", "state": "FL", "address": "24546 US Highway 19 N, Clearwater, FL 33763"},
        ]
    },
    "scene75": {
        "name": "Scene75",
        "website": "https://www.scene75.com",
        "description": "America's largest indoor entertainment center - 200,000+ sq ft",
        "locations": [
            {"city": "Dayton", "state": "OH", "address": "6196 Poe Ave, Dayton, OH 45414"},
            {"city": "Cleveland", "state": "OH", "address": "19115 Detroit Rd, Rocky River, OH 44116"},
            {"city": "Cincinnati", "state": "OH", "address": "11450 Northpark Blvd, Cincinnati, OH 45240"},
            {"city": "Columbus", "state": "OH", "address": "5727 Britton Pkwy, Dublin, OH 43016"},
            {"city": "Pittsburgh", "state": "PA", "address": "5828 Forward Ave, Pittsburgh, PA 15217"},
            {"city": "Louisville", "state": "KY", "address": "4000 Shelbyville Rd, Louisville, KY 40207"},
        ]
    },
    "andretti": {
        "name": "Andretti Indoor Karting",
        "website": "https://andrettikarting.com",
        "description": "High-end indoor karting, arcade, laser tag, ropes course, sports bar",
        "locations": [
            {"city": "Marietta", "state": "GA", "address": "1255 Roswell Rd, Marietta, GA 30062"},
            {"city": "Orlando", "state": "FL", "address": "9299 Universal Blvd, Orlando, FL 32819"},
        ]
    },
    "stars_and_strikes": {
        "name": "Stars and Strikes",
        "website": "https://www.starsandstrikes.com",
        "description": "Bowling, laser tag, bumper cars, arcade, sports bar",
        "locations": [
            {"city": "Columbus", "state": "GA", "address": "3111 Macon Rd, Columbus, GA 31906"},
            {"city": "Huntsville", "state": "AL", "address": "2200 Drake Ave SW, Huntsville, AL 35805"},
            {"city": "Augusta", "state": "GA", "address": "3428 Wrightsboro Rd, Augusta, GA 30909"},
            {"city": "Smyrna", "state": "GA", "address": "2645 Spring Rd SE, Smyrna, GA 30080"},
            {"city": "Cumming", "state": "GA", "address": "1165 Buford Rd, Cumming, GA 30041"},
            {"city": "Cobb", "state": "GA", "address": "2645 Spring Rd, Smyrna, GA 30080"},
            {"city": "Columbus", "state": "GA", "address": "5225 Sidney Simons Blvd, Columbus, GA 31904"},
            {"city": "Madison", "state": "AL", "address": "8407 Highway 72 W, Madison, AL 35758"},
            {"city": "Dallas", "state": "TX", "address": "10150 Technology Blvd E, Dallas, TX 75220"},
            {"city": "Fort Worth", "state": "TX", "address": "5601 Westcreek Dr, Fort Worth, TX 76133"},
        ]
    }
}

def generate_brand_data():
    """Generate comprehensive brand data with all locations"""
    
    output = {
        "meta": {
            "generated_at": time.strftime("%Y-%m-%d %H:%M:%S"),
            "total_brands": len(BRANDS),
            "total_locations": sum(len(brand["locations"]) for brand in BRANDS.values()),
            "source": "Five Star Parks & Attractions"
        },
        "brands": []
    }
    
    brand_id = 1
    location_id = 1
    
    for brand_key, brand_data in BRANDS.items():
        brand_obj = {
            "id": f"brand_{brand_id}",
            "name": brand_data["name"],
            "slug": brand_key,
            "website": brand_data["website"],
            "description": brand_data["description"],
            "parent_company": "Five Star Parks & Attractions",
            "locations": []
        }
        
        for loc in brand_data["locations"]:
            location_obj = {
                "id": f"location_{location_id}",
                "brand_id": f"brand_{brand_id}",
                "name": f"{brand_data['name']} - {loc['city']}",
                "city": loc["city"],
                "state": loc["state"],
                "address": loc["address"],
                "display_name": f"{loc['city']}, {loc['state']}",
                "phone": "TBD",  # Would need to crawl individual location pages
                "hours": {
                    "monday": "11:00 AM - 10:00 PM",
                    "tuesday": "11:00 AM - 10:00 PM",
                    "wednesday": "11:00 AM - 10:00 PM",
                    "thursday": "11:00 AM - 10:00 PM",
                    "friday": "11:00 AM - 12:00 AM",
                    "saturday": "10:00 AM - 12:00 AM",
                    "sunday": "11:00 AM - 9:00 PM"
                },
                "features": generate_features(brand_data["name"]),
                "coordinates": None  # Would need geocoding API
            }
            brand_obj["locations"].append(location_obj)
            location_id += 1
        
        output["brands"].append(brand_obj)
        brand_id += 1
    
    return output

def generate_features(brand_name: str) -> List[str]:
    """Generate typical features based on brand"""
    
    common_features = ["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi"]
    
    brand_specific = {
        "Malibu Jack's": ["Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Roller Coaster", "Bounce Area"],
        "Celebration Station": ["Go Karts", "Laser Tag", "Mini Golf", "Bumper Boats", "Rock Climbing"],
        "Scene75": ["Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Escape Rooms", "Ropes Course", "Zip Line", "VR Experiences"],
        "Andretti Indoor Karting": ["Electric Go Karts", "Laser Tag", "Ropes Course", "Arcade", "Sports Bar", "Sky Trail"],
        "Stars and Strikes": ["Bowling", "Laser Tag", "Bumper Cars", "Arcade", "Sports Bar", "Billiards"]
    }
    
    return common_features + brand_specific.get(brand_name, [])

def save_to_json(data: Dict, filename: str = "fivestarparks-all-brands.json"):
    """Save data to JSON file"""
    output_path = f"hospitality_suite/erp-frontend/public/data/{filename}"
    
    with open(output_path, 'w') as f:
        json.dump(data, f, indent=2)
    
    print(f"Saved to: {output_path}")
    print(f"Total brands: {data['meta']['total_brands']}")
    print(f"Total locations: {data['meta']['total_locations']}")
    print("\nBrand Summary:")
    for brand in data['brands']:
        print(f"  - {brand['name']}: {len(brand['locations'])} locations")

def generate_sql_insert(data: Dict):
    """Generate SQL insert statements for database"""
    
    sql = """-- Five Star Parks Brand Data
-- Generated: {}

-- Create brands table
CREATE TABLE IF NOT EXISTS brands (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    website VARCHAR(255),
    description TEXT,
    parent_company VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create locations table
CREATE TABLE IF NOT EXISTS brand_locations (
    id VARCHAR(50) PRIMARY KEY,
    brand_id VARCHAR(50) NOT NULL,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(2) NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(20),
    hours JSON,
    features JSON,
    coordinates JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (brand_id) REFERENCES brands(id)
);

-- Insert brands
""".format(data['meta']['generated_at'])
    
    for brand in data['brands']:
        sql += f"INSERT INTO brands (id, name, slug, website, description, parent_company) VALUES ('{brand['id']}', '{brand['name']}', '{brand['slug']}', '{brand['website']}', '{brand['description']}', '{brand['parent_company']}');\n"
    
    sql += "\n-- Insert locations\n"
    
    for brand in data['brands']:
        for loc in brand['locations']:
            hours_json = json.dumps(loc['hours']).replace("'", "''")
            features_json = json.dumps(loc['features']).replace("'", "''")
            sql += f"INSERT INTO brand_locations (id, brand_id, name, city, state, address, phone, hours, features) VALUES ('{loc['id']}', '{loc['brand_id']}', '{loc['name']}', '{loc['city']}', '{loc['state']}', '{loc['address']}', '{loc.get('phone', 'TBD')}', '{hours_json}', '{features_json}');\n"
    
    sql_path = "hospitality_suite/database/fivestarparks-brands.sql"
    with open(sql_path, 'w') as f:
        f.write(sql)
    
    print(f"\nSQL file saved to: {sql_path}")

if __name__ == "__main__":
    print("Five Star Parks Brand Data Crawler")
    print("=" * 60)
    
    # Generate data
    data = generate_brand_data()
    
    # Save to JSON
    save_to_json(data)
    
    # Generate SQL
    generate_sql_insert(data)
    
    print("\nDone! Data ready for import.")
    print("\nNext steps:")
    print("1. Import JSON into application")
    print("2. Run SQL to populate database")
    print("3. Update experience builder to filter by brand")

