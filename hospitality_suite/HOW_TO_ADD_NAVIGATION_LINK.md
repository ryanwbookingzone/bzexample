# How to Add "Quick Package Opening" to Navigation Menu

## Option 1: Add to Main Sidebar (Recommended)

**File:** `hospitality_suite/erp-frontend/src/components/features/modern-sidebar.tsx` (or `complete-sidebar.tsx`)

**Find the "Events" section** and add the new link:

```tsx
{
  icon: Calendar,
  label: 'Events',
  href: '/events',
  badge: '12',
  subItems: [
    { label: 'All Events', href: '/events' },
    { label: 'Quick Package Opening', href: '/events/quick-open' }, // ← ADD THIS
  ],
},
```

## Option 2: Add to Dashboard Quick Actions

**File:** `hospitality_suite/erp-frontend/src/app/page.tsx`

Add a quick action card:

```tsx
<Link href="/events/quick-open">
  <Card className="cursor-pointer hover:shadow-lg transition-shadow">
    <div className="p-6">
      <Zap className="w-8 h-8 text-purple-600 mb-3" />
      <h3 className="font-semibold text-lg">Quick Package Opening</h3>
      <p className="text-sm text-gray-600 mt-1">
        Open birthday party slots in seconds
      </p>
    </div>
  </Card>
</Link>
```

## Option 3: Add to Events Page

**File:** `hospitality_suite/erp-frontend/src/app/events/page.tsx`

Add a prominent button at the top:

```tsx
<div className="flex justify-between items-center mb-6">
  <h1 className="text-3xl font-bold">Events</h1>
  <Link href="/events/quick-open">
    <Button variant="primary" size="lg">
      <Zap className="w-5 h-5 mr-2" />
      Quick Package Opening
    </Button>
  </Link>
</div>
```

## Testing the Link

1. Save the file with changes
2. Restart dev server if needed: `npm run dev`
3. Navigate to the page with the new link
4. Click the link to verify it goes to `/events/quick-open`
5. Test the full workflow

## Mobile Menu

If using mobile hamburger menu, ensure the link is also added to the mobile navigation component.

