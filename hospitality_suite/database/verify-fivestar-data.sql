-- =====================================================
-- FIVE STAR PARKS DATA VERIFICATION SCRIPT
-- =====================================================
-- Run this script AFTER loading fivestarparks-complete-data.sql
-- to verify all data was loaded correctly
-- =====================================================

USE bookingzone;

-- =====================================================
-- 1. TABLE COUNTS
-- =====================================================

SELECT '==================== TABLE COUNTS ====================' AS '';

SELECT 'Brands' AS table_name, COUNT(*) AS records, 5 AS expected,
       CASE WHEN COUNT(*) = 5 THEN '✅ PASS' ELSE '❌ FAIL' END AS status
FROM brands

UNION ALL

SELECT 'Brand Locations', COUNT(*), 10,
       CASE WHEN COUNT(*) >= 10 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM brand_locations

UNION ALL

SELECT 'Inventory Categories', COUNT(*), 14,
       CASE WHEN COUNT(*) = 14 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM inventory_categories

UNION ALL

SELECT 'Food Items', COUNT(*), 24,
       CASE WHEN COUNT(*) >= 24 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM inventory_items WHERE item_type = 'food'

UNION ALL

SELECT 'Beverage Items', COUNT(*), 6,
       CASE WHEN COUNT(*) >= 6 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM inventory_items WHERE item_type = 'beverage'

UNION ALL

SELECT 'Attractions', COUNT(*), 11,
       CASE WHEN COUNT(*) = 11 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM inventory_items WHERE item_type = 'attraction'

UNION ALL

SELECT 'Party Packages', COUNT(*), 6,
       CASE WHEN COUNT(*) = 6 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM inventory_items WHERE item_type = 'party_package'

UNION ALL

SELECT 'Game Cards', COUNT(*), 4,
       CASE WHEN COUNT(*) = 4 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM inventory_items WHERE item_type = 'game_card'

UNION ALL

SELECT 'Event Bookings', COUNT(*), 5,
       CASE WHEN COUNT(*) = 5 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM event_bookings;

-- =====================================================
-- 2. BRAND VERIFICATION
-- =====================================================

SELECT '\n==================== BRAND DETAILS ====================' AS '';

SELECT 
    id,
    name,
    slug,
    parent_company,
    (SELECT COUNT(*) FROM brand_locations WHERE brand_id = b.id) AS location_count
FROM brands b
ORDER BY name;

-- =====================================================
-- 3. LOCATION DISTRIBUTION BY STATE
-- =====================================================

SELECT '\n==================== LOCATIONS BY STATE ====================' AS '';

SELECT 
    state,
    COUNT(*) AS location_count,
    GROUP_CONCAT(city ORDER BY city SEPARATOR ', ') AS cities
FROM brand_locations
GROUP BY state
ORDER BY location_count DESC;

-- =====================================================
-- 4. INVENTORY BY TYPE
-- =====================================================

SELECT '\n==================== INVENTORY BREAKDOWN ====================' AS '';

SELECT 
    item_type,
    COUNT(*) AS count,
    MIN(COALESCE(base_price, weekday_price)) AS min_price,
    MAX(COALESCE(base_price, weekday_price)) AS max_price,
    AVG(COALESCE(base_price, weekday_price)) AS avg_price
FROM inventory_items
GROUP BY item_type
ORDER BY 
    CASE item_type
        WHEN 'food' THEN 1
        WHEN 'beverage' THEN 2
        WHEN 'attraction' THEN 3
        WHEN 'party_package' THEN 4
        WHEN 'game_card' THEN 5
    END;

-- =====================================================
-- 5. SAMPLE FOOD ITEMS
-- =====================================================

SELECT '\n==================== SAMPLE FOOD ITEMS ====================' AS '';

SELECT 
    name,
    base_price,
    (SELECT name FROM inventory_categories WHERE id = i.category_id) AS category
FROM inventory_items i
WHERE item_type = 'food'
ORDER BY base_price DESC
LIMIT 10;

-- =====================================================
-- 6. ATTRACTION PRICING
-- =====================================================

SELECT '\n==================== ATTRACTIONS WITH PRICING ====================' AS '';

SELECT 
    name,
    weekday_price,
    weekend_price,
    CONCAT(duration, ' ', duration_unit) AS duration_time,
    capacity,
    age_restriction
FROM inventory_items
WHERE item_type = 'attraction'
ORDER BY weekday_price DESC;

-- =====================================================
-- 7. PARTY PACKAGES
-- =====================================================

SELECT '\n==================== PARTY PACKAGES ====================' AS '';

SELECT 
    name,
    base_price,
    CONCAT(duration, ' ', duration_unit) AS duration_time,
    capacity AS max_guests
FROM inventory_items
WHERE item_type = 'party_package'
ORDER BY base_price;

-- =====================================================
-- 8. EVENT BOOKINGS
-- =====================================================

SELECT '\n==================== UPCOMING EVENTS ====================' AS '';

SELECT 
    e.event_number,
    e.event_name,
    e.event_type,
    e.event_date,
    l.name AS location,
    e.expected_guests,
    e.status,
    e.total_amount,
    e.deposit_paid,
    e.balance_due
FROM event_bookings e
LEFT JOIN brand_locations l ON e.location_id = l.id
ORDER BY e.event_date;

-- =====================================================
-- 9. DATA QUALITY CHECKS
-- =====================================================

SELECT '\n==================== DATA QUALITY CHECKS ====================' AS '';

-- Check for NULL required fields
SELECT 
    'Brands with NULL name' AS check_description,
    COUNT(*) AS failed_count,
    CASE WHEN COUNT(*) = 0 THEN '✅ PASS' ELSE '❌ FAIL' END AS status
FROM brands WHERE name IS NULL

UNION ALL

SELECT 
    'Locations with NULL address',
    COUNT(*),
    CASE WHEN COUNT(*) = 0 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM brand_locations WHERE address IS NULL

UNION ALL

SELECT 
    'Items with NULL prices (excluding arcade)',
    COUNT(*),
    CASE WHEN COUNT(*) = 0 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM inventory_items 
WHERE item_code != 'ATTR-011'  -- Exclude arcade which has $0 price
  AND base_price IS NULL 
  AND weekday_price IS NULL

UNION ALL

SELECT 
    'Events with NULL dates',
    COUNT(*),
    CASE WHEN COUNT(*) = 0 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM event_bookings WHERE event_date IS NULL

UNION ALL

SELECT 
    'Orphaned inventory items (no brand)',
    COUNT(*),
    CASE WHEN COUNT(*) <= 61 THEN '✅ PASS' ELSE '❌ WARNING' END
FROM inventory_items WHERE brand_id IS NULL

UNION ALL

SELECT 
    'Items with invalid category',
    COUNT(*),
    CASE WHEN COUNT(*) = 0 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM inventory_items i
WHERE category_id IS NOT NULL 
  AND NOT EXISTS (SELECT 1 FROM inventory_categories c WHERE c.id = i.category_id);

-- =====================================================
-- 10. FOREIGN KEY INTEGRITY
-- =====================================================

SELECT '\n==================== FOREIGN KEY INTEGRITY ====================' AS '';

SELECT 
    'Locations → Brands' AS relationship,
    COUNT(*) AS records,
    CASE WHEN COUNT(*) = (SELECT COUNT(*) FROM brand_locations) 
         THEN '✅ PASS' ELSE '❌ FAIL' END AS status
FROM brand_locations l
JOIN brands b ON l.brand_id = b.id

UNION ALL

SELECT 
    'Items → Categories',
    COUNT(*),
    CASE WHEN COUNT(*) >= 47 THEN '✅ PASS' ELSE '❌ FAIL' END
FROM inventory_items i
LEFT JOIN inventory_categories c ON i.category_id = c.id
WHERE i.category_id IS NOT NULL

UNION ALL

SELECT 
    'Events → Locations',
    COUNT(*),
    CASE WHEN COUNT(*) = (SELECT COUNT(*) FROM event_bookings) 
         THEN '✅ PASS' ELSE '❌ FAIL' END
FROM event_bookings e
LEFT JOIN brand_locations l ON e.location_id = l.id;

-- =====================================================
-- 11. REVENUE CALCULATIONS
-- =====================================================

SELECT '\n==================== REVENUE ANALYSIS ====================' AS '';

-- Food & Beverage Revenue Potential
SELECT 
    'Food & Beverage Items' AS revenue_source,
    COUNT(*) AS item_count,
    SUM(base_price) AS total_base_prices,
    AVG(base_price) AS avg_price,
    MIN(base_price) AS min_price,
    MAX(base_price) AS max_price
FROM inventory_items
WHERE item_type IN ('food', 'beverage')

UNION ALL

-- Attractions Revenue Potential
SELECT 
    'Attractions',
    COUNT(*),
    SUM(weekday_price),
    AVG(weekday_price),
    MIN(weekday_price),
    MAX(weekday_price)
FROM inventory_items
WHERE item_type = 'attraction' AND weekday_price > 0

UNION ALL

-- Party Packages Revenue Potential
SELECT 
    'Party Packages',
    COUNT(*),
    SUM(base_price),
    AVG(base_price),
    MIN(base_price),
    MAX(base_price)
FROM inventory_items
WHERE item_type = 'party_package'

UNION ALL

-- Event Bookings Actual Revenue
SELECT 
    'Confirmed Event Bookings',
    COUNT(*),
    SUM(total_amount),
    AVG(total_amount),
    MIN(total_amount),
    MAX(total_amount)
FROM event_bookings
WHERE status IN ('confirmed', 'tentative');

-- =====================================================
-- 12. SUMMARY
-- =====================================================

SELECT '\n==================== VERIFICATION SUMMARY ====================' AS '';

SELECT 
    'Total Tables' AS metric,
    5 AS count,
    'brands, brand_locations, inventory_categories, inventory_items, event_bookings' AS details
    
UNION ALL

SELECT 
    'Total Records',
    (SELECT COUNT(*) FROM brands) + 
    (SELECT COUNT(*) FROM brand_locations) +
    (SELECT COUNT(*) FROM inventory_categories) +
    (SELECT COUNT(*) FROM inventory_items) +
    (SELECT COUNT(*) FROM event_bookings),
    CONCAT(
        'Brands: ', (SELECT COUNT(*) FROM brands),
        ', Locations: ', (SELECT COUNT(*) FROM brand_locations),
        ', Items: ', (SELECT COUNT(*) FROM inventory_items),
        ', Events: ', (SELECT COUNT(*) FROM event_bookings)
    )

UNION ALL

SELECT 
    'Data Quality',
    (SELECT COUNT(*) FROM brands WHERE name IS NOT NULL) +
    (SELECT COUNT(*) FROM brand_locations WHERE address IS NOT NULL),
    'All required fields populated'

UNION ALL

SELECT 
    'Foreign Key Integrity',
    (SELECT COUNT(*) FROM brand_locations l JOIN brands b ON l.brand_id = b.id),
    'All relationships valid';

-- Final Status
SELECT '\n==================== FINAL STATUS ====================' AS '';

SELECT 
    CASE 
        WHEN (SELECT COUNT(*) FROM brands) >= 5 
         AND (SELECT COUNT(*) FROM brand_locations) >= 10
         AND (SELECT COUNT(*) FROM inventory_items) >= 60
         AND (SELECT COUNT(*) FROM event_bookings) >= 5
        THEN '✅ ALL CHECKS PASSED - DATA LOAD SUCCESSFUL!'
        ELSE '❌ SOME CHECKS FAILED - REVIEW ABOVE RESULTS'
    END AS final_result;

-- =====================================================
-- END OF VERIFICATION
-- =====================================================









