# -*- coding: utf-8 -*-
"""
Five Star Parks & Attractions - Complete Data Setup
Real data from fivestarparks.com for demo
"""

import frappe

def setup_five_star_parks():
    """
    Setup Five Star Parks brands, locations, card types, and pricing
    """
    
    # ==================== BRANDS ====================
    brands = [
        {
            "name": "Fun Land",
            "description": "Family entertainment with laser tag, mini golf, arcade, and go-karts",
            "logo_url": "https://www.visitfunland.com/assets/logo.png",
            "primary_color": "#FF6B35",
            "locations": [
                {
                    "name": "Fun Land Fredericksburg",
                    "address": "1351 Central Park Blvd.",
                    "city": "Fredericksburg",
                    "state": "VA",
                    "zip": "22401",
                    "phone": "(540) 371-8337",
                    "website": "https://www.visitfunland.com/fredericksburg"
                },
                {
                    "name": "Fun Land Fairfax",
                    "address": "5111 Westfields Blvd.",
                    "city": "Centerville",
                    "state": "VA",
                    "zip": "20120",
                    "phone": "(703) 815-1211",
                    "website": "https://www.visitfunland.com/fairfax"
                }
            ]
        },
        {
            "name": "Scene75",
            "description": "America's largest indoor entertainment center with 135,000+ sq ft",
            "logo_url": "https://www.scene75.com/assets/logo.png",
            "primary_color": "#E31837",
            "locations": [
                {
                    "name": "Scene75 Chicago",
                    "address": "460 S Weber Rd",
                    "city": "Romeoville",
                    "state": "IL",
                    "zip": "60446",
                    "phone": "(815) 463-0875",
                    "website": "https://www.scene75.com/chicago"
                },
                {
                    "name": "Scene75 Cincinnati",
                    "address": "876 OH-28",
                    "city": "Milford",
                    "state": "OH",
                    "zip": "45150",
                    "phone": "(513) 965-5995",
                    "website": "https://www.scene75.com/cincinnati"
                },
                {
                    "name": "Scene75 Cleveland",
                    "address": "3688 Center Rd.",
                    "city": "Brunswick",
                    "state": "OH",
                    "zip": "44212",
                    "phone": "(330) 273-7575",
                    "website": "https://www.scene75.com/cleveland"
                },
                {
                    "name": "Scene75 Columbus",
                    "address": "5033 Tuttle Crossing Blvd",
                    "city": "Dublin",
                    "state": "OH",
                    "zip": "43016",
                    "phone": "(614) 734-0375",
                    "website": "https://www.scene75.com/columbus"
                },
                {
                    "name": "Scene75 Dayton",
                    "address": "6196 Poe Ave",
                    "city": "Dayton",
                    "state": "OH",
                    "zip": "45414",
                    "phone": "(937) 264-0775",
                    "website": "https://www.scene75.com/dayton"
                }
            ]
        },
        {
            "name": "Malibu Jack's",
            "description": "Family fun center featuring go-karts, laser tag, mini golf, and arcade",
            "logo_url": "https://www.malibujacks.net/assets/logo.png",
            "primary_color": "#00A0E3",
            "locations": [
                {
                    "name": "Malibu Jack's Lafayette",
                    "address": "2415 Sagamore Parkway South Ste 1980",
                    "city": "Lafayette",
                    "state": "IN",
                    "zip": "47905",
                    "phone": "(765) 446-5225",
                    "website": "https://www.malibujacks.net/lafayette"
                },
                {
                    "name": "Malibu Jack's Ashland",
                    "address": "10699 US-60 W",
                    "city": "Ashland",
                    "state": "KY",
                    "zip": "41102",
                    "phone": "(606) 929-7529",
                    "website": "https://www.malibujacks.net/ashland"
                },
                {
                    "name": "Malibu Jack's Lexington",
                    "address": "2520 Nicholasville Rd",
                    "city": "Lexington",
                    "state": "KY",
                    "zip": "40503",
                    "phone": "(859) 266-5225",
                    "website": "https://www.malibujacks.net/lexington"
                },
                {
                    "name": "Malibu Jack's Louisville",
                    "address": "1915 S Hurstbourne Pkwy",
                    "city": "Louisville",
                    "state": "KY",
                    "zip": "40220",
                    "phone": "(502) 412-8070",
                    "website": "https://www.malibujacks.net/louisville"
                }
            ]
        },
        {
            "name": "Celebration Station",
            "description": "Family entertainment center with arcade, go-karts, laser tag, and mini golf",
            "logo_url": "https://www.celebrationstation.com/assets/logo.png",
            "primary_color": "#FFC20E",
            "locations": [
                {
                    "name": "Celebration Station Clearwater",
                    "address": "24546 US 19 North",
                    "city": "Clearwater",
                    "state": "FL",
                    "zip": "33763",
                    "phone": "(727) 791-1799",
                    "website": "https://www.celebrationstation.com/clearwater"
                },
                {
                    "name": "Celebration Station Baton Rouge",
                    "address": "10111 Gwenadele Ave",
                    "city": "Baton Rouge",
                    "state": "LA",
                    "zip": "70816",
                    "phone": "(225) 819-2985",
                    "website": "https://www.celebrationstation.com/baton-rouge"
                },
                {
                    "name": "Celebration Station Greensboro",
                    "address": "4315 Big Tree Way",
                    "city": "Greensboro",
                    "state": "NC",
                    "zip": "27409",
                    "phone": "(336) 316-0606",
                    "website": "https://www.celebrationstation.com/greensboro"
                },
                {
                    "name": "Celebration Station Oklahoma City",
                    "address": "509 Westline Dr",
                    "city": "Oklahoma City",
                    "state": "OK",
                    "zip": "73108",
                    "phone": "(405) 947-7777",
                    "website": "https://www.celebrationstation.com/oklahoma-city"
                },
                {
                    "name": "Celebration Station Mesquite",
                    "address": "4040 Towne Crossing Boulevard",
                    "city": "Mesquite",
                    "state": "TX",
                    "zip": "75150",
                    "phone": "(972) 279-7888",
                    "website": "https://www.celebrationstation.com/mesquite"
                }
            ]
        },
        {
            "name": "The Track Family Fun Parks",
            "description": "Branson's original go-kart attraction with thrill rides and arcades",
            "logo_url": "https://www.bransontracks.com/assets/logo.png",
            "primary_color": "#D32F2F",
            "locations": [
                {
                    "name": "The Track #1",
                    "address": "3525 W 76 Country Blvd",
                    "city": "Branson",
                    "state": "MO",
                    "zip": "65616",
                    "phone": "(417) 334-1612",
                    "website": "https://www.bransontracks.com"
                },
                {
                    "name": "The Track #2",
                    "address": "3345 W 76 Country Blvd",
                    "city": "Branson",
                    "state": "MO",
                    "zip": "65616",
                    "phone": "(417) 334-1617",
                    "website": "https://www.bransontracks.com"
                },
                {
                    "name": "The Track #3",
                    "address": "2505 W 76 Country Blvd",
                    "city": "Branson",
                    "state": "MO",
                    "zip": "65616",
                    "phone": "(417) 334-1619",
                    "website": "https://www.bransontracks.com"
                }
            ]
        },
        {
            "name": "Craig's Cruisers",
            "description": "Michigan's premier family fun centers with indoor and outdoor attractions",
            "logo_url": "https://www.craigscruisers.com/assets/logo.png",
            "primary_color": "#00B4D8",
            "locations": [
                {
                    "name": "Craig's Cruisers Grand Rapids",
                    "address": "5730 Clyde Park Ave SW",
                    "city": "Wyoming",
                    "state": "MI",
                    "zip": "49509",
                    "phone": "(616) 532-7500",
                    "website": "https://www.craigscruisers.com/grand-rapids"
                },
                {
                    "name": "Craig's Cruisers Holland",
                    "address": "651 Chicago Dr",
                    "city": "Holland",
                    "state": "MI",
                    "zip": "49423",
                    "phone": "(616) 786-7229",
                    "website": "https://www.craigscruisers.com/holland"
                },
                {
                    "name": "Craig's Cruisers Muskegon",
                    "address": "1551 Pontaluna Rd",
                    "city": "Norton Shores",
                    "state": "MI",
                    "zip": "49444",
                    "phone": "(231) 798-8888",
                    "website": "https://www.craigscruisers.com/muskegon"
                }
            ]
        },
        {
            "name": "Xtreme Racing",
            "description": "High-speed racing experience with state-of-the-art electric karts",
            "logo_url": "https://www.xtremeracing.com/assets/logo.png",
            "primary_color": "#FF1744",
            "locations": [
                {
                    "name": "Xtreme Racing Branson",
                    "address": "3600 W 76 Country Blvd",
                    "city": "Branson",
                    "state": "MO",
                    "zip": "65616",
                    "phone": "(417) 334-5700",
                    "website": "https://www.xtremeracing.com/branson"
                },
                {
                    "name": "Xtreme Racing Pigeon Forge",
                    "address": "2750 Parkway",
                    "city": "Pigeon Forge",
                    "state": "TN",
                    "zip": "37863",
                    "phone": "(865) 366-5700",
                    "website": "https://www.xtremeracing.com/pigeon-forge"
                }
            ]
        }
    ]
    
    # ==================== CARD TYPES (Five Star Parks Standard) ====================
    card_types = [
        {
            "type_name": "Standard Play Card",
            "type_code": "STANDARD",
            "price": 0,
            "bonus_percentage": 0,
            "description": "Perfect for casual visits. No membership fee.",
            "benefits": ["Valid at all Five Star Parks locations", "Never expires", "Reloadable"],
            "card_image": "/assets/gamecard/images/standard-card.png"
        },
        {
            "type_name": "VIP Power Card",
            "type_code": "VIP",
            "price": 29.99,
            "bonus_percentage": 10,
            "description": "Annual membership with 10% bonus on every reload",
            "benefits": [
                "10% bonus credits on all reloads",
                "Valid at all Five Star Parks locations",
                "Birthday bonus: $10 free credits",
                "Priority lane access",
                "Exclusive member events"
            ],
            "card_image": "/assets/gamecard/images/vip-card.png"
        },
        {
            "type_name": "Gold Elite Card",
            "type_code": "GOLD",
            "price": 99.99,
            "bonus_percentage": 20,
            "description": "Premium annual membership with maximum benefits",
            "benefits": [
                "20% bonus credits on all reloads",
                "Valid at all Five Star Parks locations",
                "Birthday bonus: $25 free credits",
                "Priority lane access at all attractions",
                "Free guest passes (4 per year)",
                "Exclusive member events",
                "10% off food and beverages"
            ],
            "card_image": "/assets/gamecard/images/gold-card.png"
        },
        {
            "type_name": "Youth Card",
            "type_code": "YOUTH",
            "price": 0,
            "bonus_percentage": 5,
            "description": "For guests 12 and under. Includes parental controls.",
            "benefits": [
                "5% bonus on reloads",
                "Parent-controlled spending limits",
                "Age-appropriate attraction access",
                "Valid at all Five Star Parks locations"
            ],
            "card_image": "/assets/gamecard/images/youth-card.png"
        },
        {
            "type_name": "Group/Party Card",
            "type_code": "GROUP",
            "price": 0,
            "bonus_percentage": 15,
            "description": "Perfect for birthday parties and group events",
            "benefits": [
                "15% bonus on reloads of $100+",
                "Shared balance for groups",
                "Party host receives extra 10% bonus",
                "Valid at all Five Star Parks locations"
            ],
            "card_image": "/assets/gamecard/images/group-card.png"
        }
    ]
    
    # ==================== TOPUP PACKAGES (Five Star Parks Actual Pricing) ====================
    topup_packages = [
        {
            "package_name": "$25 Value Card",
            "amount": 25.00,
            "bonus_amount": 5.00,
            "bonus_percentage": 20,
            "description": "Get $30 in play credits",
            "display_order": 1,
            "badge_text": "POPULAR",
            "badge_color": "#48BB78"
        },
        {
            "package_name": "$50 Value Card",
            "amount": 50.00,
            "bonus_amount": 15.00,
            "bonus_percentage": 30,
            "description": "Get $65 in play credits",
            "display_order": 2,
            "badge_text": "BEST VALUE",
            "badge_color": "#ED8936"
        },
        {
            "package_name": "$75 Value Card",
            "amount": 75.00,
            "bonus_amount": 25.00,
            "bonus_percentage": 33,
            "description": "Get $100 in play credits",
            "display_order": 3,
            "badge_text": "GREAT DEAL",
            "badge_color": "#667EEA"
        },
        {
            "package_name": "$100 Value Card",
            "amount": 100.00,
            "bonus_amount": 40.00,
            "bonus_percentage": 40,
            "description": "Get $140 in play credits",
            "display_order": 4,
            "badge_text": "PREMIUM",
            "badge_color": "#9F7AEA"
        },
        {
            "package_name": "$200 Value Card",
            "amount": 200.00,
            "bonus_amount": 100.00,
            "bonus_percentage": 50,
            "description": "Get $300 in play credits",
            "display_order": 5,
            "badge_text": "ULTIMATE",
            "badge_color": "#F56565"
        }
    ]
    
    # ==================== ATTRACTION PRICING ====================
    attraction_prices = {
        "Go-Karts (Single Race)": 11.00,
        "Go-Karts (2 Races)": 20.00,
        "Go-Karts (3 Races)": 28.00,
        "Mini Golf (Ages 5+)": 12.00,
        "Mini Golf (Ages 4 & Under)": 10.00,
        "Mini Golf (Ages 64+)": 10.00,
        "Laser Tag (Single Game)": 10.00,
        "Laser Tag (3 Games)": 25.00,
        "Bumper Boats": 8.00,
        "Bumper Cars": 8.00,
        "Climbing Wall": 8.00,
        "Zip Line": 10.00,
        "Arcade Games": "1.00-4.00 per game",
        "VR Experiences": 10.00,
        "Batting Cages (15 pitches)": 3.00,
        "Rock Climbing": 12.00,
        "Sky Trail Ropes Course": 15.00
    }
    
    return {
        "brands": brands,
        "card_types": card_types,
        "topup_packages": topup_packages,
        "attraction_prices": attraction_prices
    }


def install_five_star_parks_data():
    """
    Install Five Star Parks data into Frappe
    """
    print("🎮 Installing Five Star Parks data...")
    
    data = setup_five_star_parks()
    
    # Install Card Types
    print("\n📇 Creating card types...")
    for ct in data["card_types"]:
        if not frappe.db.exists("GameCard Type", ct["type_code"]):
            doc = frappe.get_doc({
                "doctype": "GameCard Type",
                **ct
            })
            doc.insert()
            print(f"  ✅ {ct['type_name']}")
    
    # Install Topup Packages
    print("\n💰 Creating topup packages...")
    for pkg in data["topup_packages"]:
        if not frappe.db.exists("Topup Package", pkg["package_name"]):
            doc = frappe.get_doc({
                "doctype": "Topup Package",
                **pkg
            })
            doc.insert()
            print(f"  ✅ {pkg['package_name']}: ${pkg['amount']:.2f} + ${pkg['bonus_amount']:.2f} bonus")
    
    frappe.db.commit()
    
    print("\n✅ Five Star Parks data installed successfully!")
    print(f"\n📊 Summary:")
    print(f"  • {len(data['brands'])} brands")
    print(f"  • {sum(len(b['locations']) for b in data['brands'])} locations")
    print(f"  • {len(data['card_types'])} card types")
    print(f"  • {len(data['topup_packages'])} topup packages")
    print(f"  • {len(data['attraction_prices'])} attraction types")
    
    return data


# Command to run from bench console
def setup():
    """
    Run this from bench console:
    bench --site gamecard.local console
    
    >>> from gamecard.gamecard.fixtures.five_star_parks_data import install_five_star_parks_data
    >>> install_five_star_parks_data()
    """
    return install_five_star_parks_data()


if __name__ == "__main__":
    install_five_star_parks_data()







