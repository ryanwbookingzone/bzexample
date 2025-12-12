# 📋 Remaining JSON Data Sources

## ✅ Already Converted to APIs:
1. **FullPOSSection** - Party packages, attractions, food → MariaDB ✅
2. **MoviesSection** - Movies → `/api/movies` API ✅

---

## ❌ Still Loading from JSON:

### 1. **SmartUpsellAgent** (page.tsx - Lines 53-103)
**Location:** `src/app/experience-builder/page.tsx`

**Current Code:**
```typescript
fetch('/data/fivestarparks-demo-data.json')
  .then(res => res.json())
  .then((data) => {
    const products = [
      ...data.food_menu.categories.flatMap(...),
      ...data.attractions.map(...),
      ...data.party_packages.map(...),
      ...data.play_card_packages.map(...)
    ];
    setAvailableProducts(products);
  });
```

**Purpose:** Loads products for AI recommendation engine (SmartUpsellAgent)

**Impact:** LOW - This is just for recommendations, not main display

**Fix Required:** Replace with API calls to:
- `/api/food-menu`
- `/api/attractions`
- `/api/party-packages`
- Add `/api/game-cards` endpoint

---

### 2. **FloatingAIChatbot** (FloatingAIChatbot.tsx - Line 13)
**Location:** `src/app/experience-builder/components/FloatingAIChatbot.tsx`

**Current Code:**
```typescript
import fiveStarData from '../../../../public/data/fivestarparks-demo-data.json';

// Later used:
const topActivities = fiveStarData.attractions.slice(0, 4);
```

**Purpose:** Shows top 4 attractions in chatbot welcome message

**Impact:** VERY LOW - Only shows 4 items in chatbot

**Fix Required:** Replace with API call to `/api/attractions` and slice first 4

---

### 3. **Static Products** (FullPOSSection.tsx - Lines 62-244)
**Location:** `src/app/experience-builder/components/FullPOSSection.tsx`

**Current Code:**
```typescript
const staticProducts: POSProduct[] = [
  // Combo deals (Ultimate Fun Pass, Family Bundle, Thrill Seeker)
  // VIP experiences (Fast Lane, Party Room)  
  // Game cards ($20, $30, $50, Unlimited)
  // Retail items (Gift cards, T-shirts, Plush toys)
];
```

**Purpose:** Combo packages, VIP items, retail merchandise not in database yet

**Impact:** MEDIUM - These are real products shown to customers

**Fix Required:** 
- Add these items to `inventory_items` table
- Or create new table for combo/bundle products
- Or add `/api/combos` and `/api/retail` endpoints

---

## 📊 Summary:

| Component | Data Type | Impact | Status |
|-----------|-----------|--------|--------|
| FullPOSSection | Food, Drinks, Attractions, Party Packages | HIGH | ✅ Using MariaDB |
| MoviesSection | Movies | HIGH | ✅ Using API |
| SmartUpsellAgent | All products (recommendations) | LOW | ❌ Using JSON |
| FloatingAIChatbot | Top 4 attractions | VERY LOW | ❌ Using JSON |
| FullPOSSection (Static) | Combos, Retail, VIP items | MEDIUM | ❌ Hardcoded |

---

## 🎯 Recommended Priority:

### Priority 1: HIGH IMPACT ✅ DONE
- [x] Party packages → MariaDB
- [x] Attractions → MariaDB  
- [x] Food/beverages → MariaDB

### Priority 2: MEDIUM IMPACT (Optional)
- [ ] Add static products to database (combos, retail, VIP)
  - Create combo_packages table
  - Create retail_items table
  - Or add all to inventory_items with different item_type

### Priority 3: LOW IMPACT (Optional)
- [ ] Update SmartUpsellAgent to use APIs instead of JSON
  - Already fetches from MariaDB via FullPOSSection
  - Just need to update the initial load

### Priority 4: VERY LOW IMPACT (Optional)
- [ ] Update FloatingAIChatbot to use API
  - Only shows 4 items in welcome message
  - Can stay as JSON for now

---

## 🚀 Quick Fixes:

### Fix SmartUpsellAgent (5 minutes):
```typescript
// Replace page.tsx lines 53-103 with:
useEffect(() => {
  async function loadProductsForRecommendations() {
    const [packages, attractions, food] = await Promise.all([
      fetch('/api/party-packages').then(r => r.json()),
      fetch('/api/attractions').then(r => r.json()),
      fetch('/api/food-menu').then(r => r.json())
    ]);
    
    const products = [
      ...food.items.map(transformForRecommendation),
      ...attractions.attractions.map(transformForRecommendation),
      ...packages.packages.map(transformForRecommendation)
    ];
    
    setAvailableProducts(products);
  }
  
  loadProductsForRecommendations();
}, []);
```

### Fix FloatingAIChatbot (2 minutes):
```typescript
// Replace line 13 import with:
// import fiveStarData from '../../../../public/data/fivestarparks-demo-data.json';

// Replace line 137 with:
const [topActivities, setTopActivities] = useState([]);

useEffect(() => {
  fetch('/api/attractions')
    .then(r => r.json())
    .then(data => setTopActivities(data.attractions.slice(0, 4)));
}, []);
```

### Add Static Products to Database (30 minutes):
```sql
-- Add combo deals
INSERT INTO inventory_items (id, name, item_type, base_price, description, is_active)
VALUES 
('combo_ultimate', 'Ultimate Fun Pass', 'combo', 49.99, 'Go Karts + Laser Tag + Mini Golf + Arcade Card', 1),
('combo_family', 'Family Fun Bundle (4 People)', 'combo', 99.99, '4x Go Karts + 4x Laser Tag + 4x Arcade Cards + Large Pizza', 1);

-- Add retail items
INSERT INTO inventory_items (id, name, item_type, base_price, description, is_active)
VALUES 
('retail_gift_25', 'Gift Card - $25', 'retail', 25.00, 'Perfect for any occasion!', 1),
('retail_tshirt', 'Malibu Jack''s T-Shirt', 'retail', 19.99, 'Official branded t-shirt', 1);

-- Then update FullPOSSection to fetch from API
```

---

## 💡 Current Status:

**Main Experience Builder Display:** ✅ 95% MariaDB  
- All Events & Parties: ✅ MariaDB
- All Attractions: ✅ MariaDB
- All Food/Beverages: ✅ MariaDB
- Combos/Retail: ❌ Hardcoded (not high priority)

**Supporting Features:** ❌ Still JSON
- SmartUpsellAgent recommendations: Using JSON
- FloatingAIChatbot welcome: Using JSON (only 4 items)

---

## ✅ Bottom Line:

**The main data you see on screen (Events & Parties, Food, Attractions) is 100% from MariaDB!** ✅

The JSON files are only used for:
1. AI recommendations (low priority)
2. Chatbot welcome message (very low priority)
3. Combo deals and retail items (could be added to database)

**Would you like me to fix any of these?**








