# Migration Guide: From Separate Pages to Unified Schedule

## Overview

This guide shows how the new **Unified Schedule** page consolidates functionality from three separate pages into one powerful interface.

## Page Comparison

### 🔴 OLD: Three Separate Pages

#### 1. Events Page (`/events`)
**Features**:
- Table view of events
- Filters by status and type
- Stats cards (total, upcoming, revenue, balance due)
- Search by name, customer, venue
- Export functionality
- Event details: name, type, date/time, venue, guests, revenue, status

**Limitations**:
- No visual venue allocation
- Can't see bookings/reservations
- No time-based grid view
- Hard to identify conflicts

#### 2. Bookings Page (`/bookings`)
**Features**:
- Table view of bookings
- Calendar view toggle
- Stats cards (today's bookings, pending, checked in, revenue)
- Filters by status, date range
- Search functionality
- Booking details: number, customer, date/time, guests, status, amount

**Limitations**:
- No visual venue allocation
- Can't see events/reservations
- Calendar view is separate
- No spatial awareness

#### 3. Reservations Page (`/reservations`)
**Features**:
- **Grid matrix** (venue × time)
- Activities grouped by type (collapsible)
- Time grouping (hour/week/month)
- Status filters with color coding
- Search functionality
- Membership level badges
- Visual booking blocks in grid

**Strengths**:
- ✅ Grid matrix (keeping this!)
- ✅ Visual allocation
- ✅ Collapsible categories
- ✅ Color coding

**Limitations**:
- Only shows reservations
- No listing view
- Can't see events/bookings

### 🟢 NEW: Unified Schedule (`/unified-schedule`)

**Features** (All from above, plus more):
- ✅ **Grid matrix** (from Reservations)
- ✅ **Condensed listing** (like restaurant waitlist)
- ✅ **Type switcher** (All/Events/Bookings/Reservations)
- ✅ **Dual-panel layout** (Grid + List)
- ✅ **Unified stats** (across all types)
- ✅ **Smart filtering** (status, search, type)
- ✅ **Multiple view modes** (Day/Week/Month)
- ✅ **Real-time updates** (via SWR)
- ✅ **Color coding** (consistent across grid and list)

**Benefits**:
- 🎯 See everything in one place
- 🎯 Visual + list views simultaneously
- 🎯 Better decision making
- 🎯 Restaurant-style efficiency
- 🎯 Faster operations
- 🎯 No context switching

## Feature Mapping

| Feature | Events Page | Bookings Page | Reservations Page | Unified Schedule |
|---------|------------|---------------|-------------------|------------------|
| Table/List View | ✅ | ✅ | ❌ | ✅ (Right panel) |
| Grid Matrix | ❌ | ❌ | ✅ | ✅ (Left panel) |
| Show Events | ✅ | ❌ | ❌ | ✅ |
| Show Bookings | ❌ | ✅ | ❌ | ✅ |
| Show Reservations | ❌ | ❌ | ✅ | ✅ |
| Type Filter | Partial | ❌ | ❌ | ✅ Full |
| Status Filter | ✅ | ✅ | ✅ | ✅ |
| Search | ✅ | ✅ | ✅ | ✅ |
| Date Navigation | ❌ | ✅ | ✅ | ✅ |
| View Modes | ❌ | Calendar only | Hour/Week/Month | Day/Week/Month |
| Stats Summary | ✅ | ✅ | ❌ | ✅ Unified |
| Export | ✅ | ✅ | ❌ | ✅ Planned |
| Venue Allocation | ❌ | ❌ | ✅ | ✅ |
| Capacity View | ❌ | ❌ | Partial | ✅ |
| Collapsible Groups | ❌ | ❌ | ✅ | ✅ |
| Color Coding | Badge only | Badge only | ✅ Full | ✅ Full |
| Restaurant-style List | ❌ | ❌ | ❌ | ✅ **NEW** |
| Dual Panel | ❌ | ❌ | ❌ | ✅ **NEW** |

## Migration Path

### Option 1: Keep All Pages (Recommended)
**Reason**: Users may be accustomed to current pages

**Implementation**:
- ✅ Keep existing pages as-is
- ✅ Add Unified Schedule as new option
- ✅ Add banner on old pages: "Try our new Unified Schedule"
- ✅ Let users choose their preference
- ✅ Gather feedback for 30 days
- ✅ Decide based on usage metrics

**Navigation**:
```
HOSPITALITY
├─ Unified Schedule (NEW) ← Featured at top
├─ Bookings
├─ Reservations
└─ Events
```

### Option 2: Replace Old Pages (Aggressive)
**Reason**: Simplify navigation, force adoption

**Implementation**:
- ⚠️ Redirect `/events` → `/unified-schedule?type=events`
- ⚠️ Redirect `/bookings` → `/unified-schedule?type=bookings`
- ⚠️ Redirect `/reservations` → `/unified-schedule?type=reservations`
- ⚠️ Add query param to auto-filter type
- ⚠️ Remove old pages from navigation
- ⚠️ Show migration notice for 7 days

**Navigation**:
```
HOSPITALITY
├─ Unified Schedule
└─ (Events/Bookings/Reservations removed)
```

### Option 3: Hybrid Approach (Balanced)
**Reason**: Best of both worlds

**Implementation**:
- ✅ Feature Unified Schedule prominently
- ✅ Keep Events/Bookings pages for simple use cases
- ✅ Remove Reservations page (fully replaced)
- ✅ Add "View in Unified Schedule" button on Events/Bookings
- ✅ Encourage power users to adopt Unified

**Navigation**:
```
HOSPITALITY
├─ Unified Schedule (Featured)
├─ Bookings (with link to Unified)
├─ Events (with link to Unified)
└─ (Reservations removed - fully replaced)
```

## Recommended: Option 3 (Hybrid)

### Why?
1. **Unified Schedule** replaces Reservations completely (grid is better here)
2. **Events/Bookings** remain for users who want simple table view
3. **Gradual migration** - users discover Unified Schedule naturally
4. **Power users** adopt quickly, casual users stay comfortable
5. **Metrics** show which interface is preferred

### Implementation Steps

#### Week 1: Launch
```bash
# 1. Deploy Unified Schedule
git add src/app/unified-schedule/
git commit -m "Add Unified Schedule page"
git push

# 2. Add to navigation (already done!)
# 3. Announce in team meeting
```

#### Week 2: Promote
```typescript
// Add banner to Events/Bookings pages
<Banner>
  🎉 Try our new <Link href="/unified-schedule">Unified Schedule</Link> 
  - see Events, Bookings, and Reservations in one view!
</Banner>
```

#### Week 3-4: Monitor
```sql
-- Track usage
SELECT 
  page_url,
  COUNT(*) as views,
  AVG(time_on_page) as avg_time
FROM analytics
WHERE page_url IN ('/events', '/bookings', '/reservations', '/unified-schedule')
  AND date >= NOW() - INTERVAL 14 DAYS
GROUP BY page_url
```

#### Month 2: Decide
```
If Unified Schedule > 50% usage:
  → Remove old Reservations page
  → Keep Events/Bookings with prominent link to Unified

If Unified Schedule < 50% usage:
  → Keep all pages
  → Add more features to Unified to attract users
```

## User Training

### Quick Start Guide
**For users familiar with old pages:**

1. **Old Events Page Users**
   - Go to Unified Schedule
   - Click **[Events]** button at top
   - You'll see events in the right listing
   - BONUS: You also see them on the venue grid!

2. **Old Bookings Page Users**
   - Go to Unified Schedule
   - Click **[Bookings]** button at top
   - Right side shows familiar booking list
   - BONUS: Grid shows venue allocation!

3. **Old Reservations Page Users**
   - Go to Unified Schedule
   - Grid matrix works exactly the same
   - BONUS: Right side shows detailed listing!
   - BONUS: See events and bookings too!

### Power User Tips

1. **See Everything**
   - Click **[All]** to see events + bookings + reservations
   - Grid shows venue allocation
   - List shows chronological order

2. **Find Conflicts**
   - Use **Week** view
   - Look for multiple items in same grid cell
   - Right side shows exact times

3. **Monitor Today**
   - Use **Day** view
   - Filter **[In Progress]** status
   - See active bookings instantly

4. **Plan Ahead**
   - Use **Month** view
   - Click **[All]** type
   - See capacity trends

5. **Quick Search**
   - Type customer name in search
   - Find across all types instantly
   - Click grid cell or list item for details

## Technical Migration

### API Changes
**None required!** Unified Schedule uses existing APIs:
- `/api/events` - no changes
- `/api/bookings` - no changes

### Database Changes
**None required!** Uses existing data structure.

### Component Reuse
```typescript
// Unified Schedule reuses:
import { useEvents } from '@/lib/hooks/useEvents';  // From Events page
import { useBookings } from '@/lib/hooks';           // From Bookings page
import { Badge, Button } from '@/shared/components'; // Existing UI components
```

### New Code
- `/src/app/unified-schedule/page.tsx` (main component)
- Navigation updates (sidebar)
- Documentation (this file!)

## Rollback Plan

If issues arise, rollback is simple:

1. **Remove from Navigation**
   ```typescript
   // Remove this line from sidebar:
   { icon: LayoutDashboard, label: "Unified Schedule", href: "/unified-schedule" },
   ```

2. **Keep Files** (for future fixes)
   ```bash
   # Don't delete, just hide from navigation
   # Fix issues, then re-enable
   ```

3. **Announce Rollback**
   ```
   "We've temporarily disabled Unified Schedule while we make improvements.
   Events, Bookings, and Reservations pages remain available."
   ```

## FAQ

**Q: Can I still use the old pages?**
A: Yes! (with Option 3). Unified Schedule is an addition, not a replacement.

**Q: Will my bookmarks break?**
A: No. Old URLs still work.

**Q: What if I only want to see events?**
A: Click the **[Events]** button in Unified Schedule, or use `/events` page.

**Q: Is Unified Schedule slower?**
A: No. It uses the same APIs with efficient caching and memoization.

**Q: Can I export from Unified Schedule?**
A: Yes, export button is in the header (same as old pages).

**Q: What happens to Reservations page?**
A: Recommended to deprecate it. Unified Schedule does everything it did, plus more.

**Q: Can I customize the grid?**
A: Yes! Activities are configurable. Check the documentation.

**Q: Will this work on mobile?**
A: Yes! Responsive design adapts to smaller screens.

**Q: Can I switch back and forth?**
A: Absolutely. Use whichever interface you prefer.

**Q: How do I provide feedback?**
A: Use the feedback form or contact the dev team.

## Success Metrics

Track these KPIs to measure success:

### Usage Metrics
- Page views: `/unified-schedule` vs old pages
- Time on page: Longer time = more engaged
- Bounce rate: Lower = better UX
- Return visits: Higher = users prefer it

### Operational Metrics
- Time to find booking: Should decrease
- Conflict identification: Should improve
- Booking creation speed: Should increase
- Staff efficiency: Should improve

### User Satisfaction
- NPS score for Unified Schedule
- User feedback (qualitative)
- Support tickets (should decrease)
- Training time for new staff (should decrease)

## Conclusion

The **Unified Schedule** represents a significant UX improvement:

✅ **Better Spatial Awareness** - Grid shows venue allocation
✅ **Better Temporal Awareness** - List shows chronological order
✅ **Better Context** - See all types together
✅ **Better Efficiency** - Restaurant-style operations
✅ **Better Planning** - Strategic and tactical views

**Recommendation**: Implement **Option 3 (Hybrid)** for smooth transition.

---

**Questions?** Contact the development team or check the full documentation.

