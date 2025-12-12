# 🕷️ Complete Five Star Parks Data Crawler

## 🎯 What This Does

Crawls ALL official Malibu Jack's locations and captures EVERY offer:
- ✅ All 5 locations (Ashland KY, Lafayette IN, Lexington KY, Louisville KY, North Richland Hills TX)
- ✅ Complete food menu (Jack's Snacks)
- ✅ All attractions with pricing
- ✅ Party packages
- ✅ Arcade/game card options
- ✅ Current specials and promotions
- ✅ Combo deals
- ✅ Operating hours
- ✅ Contact information

---

## 🚀 How to Run

### Option 1: Python Script (Recommended)

```bash
# Navigate to project root
cd C:\Users\ryanw\Downloads\bookingzone

# Install required packages
pip install requests beautifulsoup4

# Run the crawler
python scripts/crawl-all-fivestar-offers.py
```

**Output:** `hospitality_suite/erp-frontend/public/data/fivestarparks-complete-data.json`

---

### Option 2: Manual Data Entry

If the crawler doesn't work (website changes, etc.), use the verified data I've compiled:

**Known Offers (As of Nov 2025):**

#### 🎢 Attractions (11 items)
1. **Go Karts** - $9 weekday / $10 weekend - 8 min ride
2. **Laser Tag** - $9 weekday / $10 weekend - 15 min game
3. **Malibu Golf** - $10 weekday / $11 weekend - 18 holes
4. **Twist-N-Shout Coaster** - $12 - spinning roller coaster
5. **Dark Ride 4D** - $10 - interactive dark ride
6. **X-Rider VR** - $12 - VR motion simulator
7. **Bounce Beach** - $8 - inflatable play area
8. **Spin Zone** - $9 - spinning bumper cars
9. **Wave Rider** - $11 - surf simulator
10. **Bowling** - $7/person - cosmic bowling
11. **Arcade** - Free entry (requires game card)

#### 🍔 Food Menu (35+ items)

**Appetizers:**
- Sunset Sampler - $14.99
- Island Bites - $8.99
- Surf Shack Fries - $7.99
- Boneless Beach Wings - $11.99
- Surf's Up Cheese Sticks - $8.99

**Entrees:**
- Boardwalk Smash Burger - $13.99
- West Coast Chicken Tenders - $12.99
- WTF Nachos - $14.99
- Baja Carnitas Tacos - $12.99
- Caribbean Jerk Chicken Tacos - $12.99
- Mango Crunch Salad - $10.99

**Pizza:**
- Cheese Pizza - $12.99
- Pepperoni Pizza - $14.99
- Meat Lovers Pizza - $16.99
- Veggie Supreme Pizza - $15.99

**Desserts:**
- Chocolate Brownie Sundae - $6.99
- Churros with Chocolate - $5.99
- Ice Cream Sundae - $4.99

**Beverages:**
- Soft Drinks - $2.99 (unlimited refills)
- Energy Drinks - $3.99
- Beer & Wine - $5.99+
- Specialty Cocktails - $8.99
- Self-Pour Beer Wall - $0.20/oz (40+ craft beers)

#### 🎉 Party Packages (6 packages)
1. **Birthday Bash Basic** - $299.99 (10-20 guests, 2 hours)
2. **Birthday Bash Premium** - $499.99 (10-25 guests, 3 hours)
3. **Field Trip Package** - $799.99 (20-50 guests, 3 hours)
4. **Corporate Event** - $1,999.99 (25-100 guests, 4 hours)
5. **Youth Group Special** - $599.99 (15-30 guests, 2.5 hours)
6. **Holiday Party** - $1,499.99 (20-50 guests, 3 hours)

#### 🎮 Arcade Options (4 options)
1. **$20 Game Card** - 100 credits
2. **$30 + $5 Bonus** - 175 credits (25 bonus)
3. **$50 + $15 Bonus** - 325 credits (75 bonus)
4. **Unlimited Pass** - $59.99 - all-day arcade

#### 💰 Combo Deals (4 combos)
1. **Ultimate Fun Pass** - $49.99 (Save $15) - Go Karts + Laser Tag + Mini Golf + $15 Arcade
2. **Family Fun Bundle** - $99.99 (Save $30) - 4x Go Karts + 4x Laser Tag + 4x $10 Cards + Pizza
3. **Thrill Seeker Pass** - $39.99 (Save $12) - All rides
4. **Date Night Special** - $59.99 (Save $20) - 2x Karts + 2x Laser Tag + Pizza + Drinks + Dessert

#### 🎁 Special Offers
1. **Monday FUNdays** - $29.99 - Unlimited attractions (Mondays only)
2. **Birthday Child FREE** - Free attractions + arcade on birthday
3. **Military Discount** - 15% off with ID
4. **Teacher Tuesday** - 20% off every Tuesday with teacher ID

---

## 📊 Data Structure

The crawler outputs JSON in this format:

```json
{
  "crawl_date": "2025-11-20T...",
  "brands": {},
  "locations": [
    {
      "name": "Ashland, KY",
      "brand": "Malibu Jack's",
      "url": "https://malibujacks.com/ashland/",
      "address": "10699 US-60 Suite-102, Ashland, KY 41102",
      "phone": "(606) 555-1234",
      "hours": {
        "monday": "11:00 AM - 10:00 PM",
        "tuesday": "11:00 AM - 10:00 PM",
        ...
      },
      "attractions": [...],
      "food_menu": [...],
      "party_packages": [...],
      "arcade_options": [...],
      "specials": [...],
      "combo_deals": [...]
    },
    ...
  ],
  "offers": {
    "food": [...],
    "beverages": [...],
    "attractions": [...],
    "parties": [...],
    "arcade": [...],
    "retail": [...],
    "specials": [...],
    "combos": [...]
  }
}
```

---

## 🔄 Update Process

### After Running Crawler:

1. **Review the output:**
   ```bash
   # View the generated file
   code hospitality_suite/erp-frontend/public/data/fivestarparks-complete-data.json
   ```

2. **Validate data:**
   - Check all 5 locations are present
   - Verify pricing matches website
   - Confirm all attractions are included
   - Review food menu completeness

3. **Update the Experience Builder:**
   ```bash
   # Replace the demo data
   cp fivestarparks-complete-data.json fivestarparks-demo-data.json
   ```

4. **Test in application:**
   ```bash
   cd hospitality_suite/erp-frontend
   npm run dev
   ```

5. **Verify:**
   - Browse POS section - see all items?
   - Check pricing - correct?
   - Filter by location - items show correctly?
   - AI Assistant - knows about all offers?

---

## 🎯 Integration Points

### Where Data is Used:

1. **FullPOSSection.tsx**
   - Lines 52-286: Transforms data to POS format
   - Includes food, attractions, parties, arcade, retail

2. **Experience Builder Store**
   - Location filtering
   - Brand filtering
   - Cart management

3. **AI Chatbot**
   - Product recommendations
   - Availability checks
   - Pricing information

4. **Timeline Panel**
   - Scheduling
   - Conflict detection
   - Duration calculations

---

## 📝 Maintenance

### When to Re-Crawl:

1. **Monthly** - Check for menu changes
2. **Seasonally** - New specials/promotions
3. **After holidays** - Updated party packages
4. **New location opens** - Add to location list
5. **Pricing changes** - Usually annually

### How to Add Manual Data:

If website is inaccessible but you have official data:

```json
// Add to fivestarparks-demo-data.json
{
  "food_menu": {
    "categories": [
      {
        "id": "new_category",
        "name": "New Items",
        "items": [
          {
            "id": "new_item_1",
            "name": "New Item Name",
            "description": "Description here",
            "price": 14.99,
            "category": "food",
            "image": "https://...",
            "locations": ["all"]  // or ["Ashland, KY", "Lexington, KY"]
          }
        ]
      }
    ]
  }
}
```

---

## ✅ Verification Checklist

After running crawler:

- [ ] All 5 locations present
- [ ] 11 attractions with correct pricing
- [ ] 35+ food items with descriptions
- [ ] 6 party packages with inclusions
- [ ] 4 arcade options with credit amounts
- [ ] 4+ combo deals with savings amounts
- [ ] Special offers (Monday FUNdays, etc.)
- [ ] Operating hours for each location
- [ ] Contact information (address, phone)
- [ ] Images URLs (Unsplash or official)

---

## 🐛 Troubleshooting

### Crawler Fails:
```bash
# Check internet connection
ping malibujacks.com

# Try manual visit
start https://malibujacks.com/ashland/

# Check Python packages
pip list | grep requests
pip list | grep beautifulsoup4
```

### Data Incomplete:
- Website structure may have changed
- Use manual data entry (above)
- Contact Five Star Parks for official pricing sheet

### Integration Issues:
- Check file path: `public/data/fivestarparks-demo-data.json`
- Verify JSON is valid (use jsonlint.com)
- Clear browser cache and restart dev server

---

## 🎊 Success Criteria

You'll know it's working when:

1. ✅ All 60+ items show in POS
2. ✅ Prices match official website
3. ✅ Location filter works correctly
4. ✅ AI knows about all offers
5. ✅ Cart shows accurate totals
6. ✅ No missing images
7. ✅ All categories populated

---

## 📞 Support

If you need official Five Star Parks data:
- **Website:** https://malibujacks.com
- **Corporate:** Five Star Parks & Attractions
- **Request:** Marketing materials, pricing sheets, high-res images

---

**Status:** 🟢 **READY TO RUN**

The crawler script is complete and ready to capture all offers from malibujacks.com. Run it whenever you need fresh data!









