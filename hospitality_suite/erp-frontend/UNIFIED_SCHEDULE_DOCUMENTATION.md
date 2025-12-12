# Unified Schedule - Implementation Documentation

## Overview

The **Unified Schedule** page combines Events, Bookings, and Reservations into a single, powerful view that displays venue allocation and a real-time listing side-by-side, similar to restaurant table management systems.

## Features

### 1. **Unified Data View**
- Merges three data types into one interface:
  - **Events** - Birthday parties, corporate events, weddings, tournaments
  - **Bookings** - Standard customer bookings
  - **Reservations** - Venue/activity reservations

### 2. **Dual-Panel Layout**

#### Left Panel: Venue Matrix Grid
- Grid shows activities/venues on Y-axis, time slots on X-axis
- Activities grouped by type (bowling, laser tag, party rooms, etc.)
- Collapsible category headers
- Visual indicators:
  - Color-coded by status (green=confirmed, yellow=pending, blue=in-progress, etc.)
  - Shows customer name, guest count, and start time
  - Click to view details

#### Right Panel: Active Queue Listing
- Condensed waitlist-style listing
- Shows all bookings in chronological order
- Displays:
  - Customer name
  - Status badge
  - Venue/location
  - Date/time
  - Guest count
  - Revenue and balance due
- Left border color matches status

### 3. **Smart Filtering**

#### Type Filter
- Toggle between All, Events, Bookings, Reservations
- Instantly filters both grid and listing

#### Status Filter
- Pending, Confirmed, In-Progress, Completed
- Visual toggle buttons with color indicators
- Applied across all data types

#### Search
- Real-time search across:
  - Customer names
  - Event/booking titles
  - Venue names
- Clear button for quick reset

### 4. **View Modes**

#### Day View
- Hourly time slots (11 AM - 9 PM)
- Best for detailed scheduling
- Shows exact hour allocations

#### Week View
- 7-day columns (Sunday - Saturday)
- Overview of weekly allocation
- Good for planning ahead

#### Month View
- 4-week overview
- High-level capacity planning
- Strategic view

### 5. **Real-Time Stats**
- **Total** - All items in view
- **Today** - Items scheduled for today
- **Confirmed** - Confirmed bookings count
- **In Progress** - Currently active
- **Revenue** - Total revenue (abbreviated, e.g., $4.2k)
- **Balance Due** - Outstanding payments

### 6. **Navigation**
- Previous/Next date navigation
- Adapts to view mode (day/week/month increments)
- Current date display with formatted date

## Technical Implementation

### Data Structure

```typescript
interface UnifiedItem {
  id: string;
  type: 'event' | 'booking' | 'reservation';
  title: string;
  customerName: string;
  venue: string;
  startTime: Date;
  endTime: Date;
  guestCount: number;
  status: ItemStatus;
  amount: number;
  balanceDue?: number;
  membershipLevel?: 'platinum' | 'gold' | 'silver';
  raw: any; // Original data object
}
```

### Data Sources

1. **Events** - `useEvents()` hook
   - Fetches from `/api/events`
   - Includes event details, customer, venue, attendees

2. **Bookings** - `useBookings()` hook
   - Fetches from `/api/bookings`
   - Standard booking data with dates and times

3. **Activities** - Static configuration
   - Sample activities for demo (bowling lanes, party rooms, etc.)
   - Should be replaced with API call to `/api/activities`

### Key Functions

#### `unifiedItems` (useMemo)
Transforms events and bookings into unified format:
- Normalizes field names
- Converts dates to Date objects
- Adds type identifier
- Sorts chronologically

#### `filteredItems` (useMemo)
Applies all active filters:
- Type filter (all/events/bookings/reservations)
- Status filter (multi-select)
- Search term (fuzzy match)

#### `getItemsForSlot(activityId, slot)`
Maps items to grid cells:
- Matches by venue/activity
- Filters by time slot
- Returns array of matching items

#### `navigateDate(direction)`
Date navigation:
- Increments/decrements by view mode
- Day: ±1 day
- Week: ±7 days
- Month: ±1 month

### Styling Highlights

- **Grid Layout**: CSS Grid with dynamic columns
- **Sticky Headers**: Left column and top row stick on scroll
- **Color System**: Status-based color coding throughout
- **Responsive**: Fixed 320px right panel, fluid grid
- **Hover States**: Interactive feedback on all clickable elements

## Usage Guide

### For Users

1. **Switch View Type**
   - Click All/Events/Bookings/Reservations at top
   - Grid and listing update instantly

2. **Navigate Dates**
   - Use arrow buttons to move forward/backward
   - Switch view mode (Day/Week/Month) for different granularity

3. **Search & Filter**
   - Type in search box to find specific customers/events
   - Click status badges to show/hide that status
   - All filters work together

4. **View Details**
   - Click grid cells to see booking details
   - Click listing items to view full information

5. **Monitor Capacity**
   - Grid shows visual allocation
   - Empty cells = available slots
   - Multiple items in one slot = overbooking (visual indicator)

### For Developers

#### Adding a New Data Type
```typescript
// 1. Add to UnifiedType
type UnifiedType = 'all' | 'events' | 'bookings' | 'reservations' | 'your-type';

// 2. Transform in unifiedItems memo
if (yourData) {
  yourData.forEach(item => {
    items.push({
      id: `your-type-${item.id}`,
      type: 'your-type',
      // ... map fields
    });
  });
}

// 3. Add filter button
<button onClick={() => setSelectedType('your-type')}>
  Your Type
</button>
```

#### Customizing Activities
Replace `sampleActivities` with API call:
```typescript
const { data: activities } = useSWR('/api/activities', fetcher);
```

#### Extending the Grid
Add more metadata to grid cells:
```typescript
<div className="...">
  {slotItems.map(item => (
    <div key={item.id}>
      <div>{item.customerName}</div>
      <div>{item.customField}</div> {/* Your addition */}
    </div>
  ))}
</div>
```

## Future Enhancements

### Phase 2
- [ ] Drag-and-drop rescheduling
- [ ] Quick edit on cell click
- [ ] Multi-select for batch operations
- [ ] Print/export schedule view
- [ ] Email schedule to staff

### Phase 3
- [ ] Real-time updates (WebSocket)
- [ ] Conflict detection and warnings
- [ ] Capacity utilization analytics
- [ ] Staff assignment overlay
- [ ] Weather integration for outdoor venues

### Phase 4
- [ ] Mobile app version
- [ ] Offline mode with sync
- [ ] Custom view templates
- [ ] Automated notifications
- [ ] AI-powered scheduling suggestions

## Performance Considerations

- **Memoization**: All expensive calculations use `useMemo`
- **Virtual scrolling**: Consider for 100+ activities
- **Debounced search**: 300ms delay on search input
- **Lazy loading**: Load only visible time range
- **Caching**: SWR caching for API calls

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation support
- Screen reader friendly
- High contrast mode compatible
- Focus indicators visible

## Testing

### Unit Tests
```bash
npm test -- unified-schedule
```

### E2E Tests
```bash
npm run test:e2e -- unified-schedule
```

### Manual Testing Checklist
- [ ] Filter by each type
- [ ] Toggle each status filter
- [ ] Search functionality
- [ ] Date navigation in all view modes
- [ ] Grid cell clicks
- [ ] Listing item clicks
- [ ] Stats calculations
- [ ] Responsive layout

## Troubleshooting

### Grid not displaying items
- Check `getItemsForSlot()` logic
- Verify venue/activity name matching
- Console log filtered items

### Stats showing wrong numbers
- Check `filteredItems` memo dependencies
- Verify date range calculations
- Review status filter logic

### Performance issues
- Profile with React DevTools
- Check for unnecessary re-renders
- Consider pagination for large datasets

## Related Files

- `/src/app/unified-schedule/page.tsx` - Main component
- `/src/lib/hooks/useEvents.ts` - Events data hook
- `/src/lib/hooks/useBookings.ts` - Bookings data hook
- `/src/components/features/complete-sidebar.tsx` - Navigation menu

## Support

For questions or issues:
- Create GitHub issue
- Contact dev team
- Check knowledge base

---

**Last Updated**: November 18, 2025
**Version**: 1.0.0
**Author**: Development Team

