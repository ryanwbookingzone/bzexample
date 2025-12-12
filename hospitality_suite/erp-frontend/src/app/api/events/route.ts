import { NextRequest, NextResponse } from 'next/server';
import { frappeClient } from '@/lib/frappe-client';

const mockEvents = [
  {
    id: 'EVT-001',
    name: "Sarah's 30th Birthday Party",
    type: 'birthday' as const,
    status: 'confirmed' as const,
    start_date: '2025-01-25T18:00:00Z',
    end_date: '2025-01-25T22:00:00Z',
    customer_name: 'Sarah Johnson',
    customer_email: 'sarah.j@email.com',
    customer_phone: '(555) 111-2222',
    attendees: 25,
    venue: 'Party Room A',
    total_amount: 1250.00,
    deposit_paid: 500.00,
    balance_due: 750.00,
    activities: ['Bowling', 'Arcade', 'Karaoke'],
    special_requests: 'Birthday cake needed, vegetarian options',
    notes: 'Surprise party - dont call customer directly',
    created_at: '2025-01-10T10:00:00Z',
  },
  {
    id: 'EVT-002',
    name: 'TechCorp Team Building',
    type: 'corporate' as const,
    status: 'confirmed' as const,
    start_date: '2025-01-28T14:00:00Z',
    end_date: '2025-01-28T18:00:00Z',
    customer_name: 'Mike Chen',
    customer_email: 'mike.chen@techcorp.com',
    customer_phone: '(555) 222-3333',
    attendees: 50,
    venue: 'Multiple Venues',
    total_amount: 3500.00,
    deposit_paid: 1750.00,
    balance_due: 1750.00,
    activities: ['Axe Throwing', 'Bowling Tournament', 'VIP Lounge'],
    special_requests: 'Need AV equipment, company branding',
    created_at: '2025-01-05T14:30:00Z',
  },
  {
    id: 'EVT-003',
    name: 'Smith-Williams Wedding Reception',
    type: 'wedding' as const,
    status: 'in_progress' as const,
    start_date: '2025-01-20T19:00:00Z',
    end_date: '2025-01-21T01:00:00Z',
    customer_name: 'Emma Smith',
    customer_email: 'emma.smith@email.com',
    customer_phone: '(555) 333-4444',
    attendees: 120,
    venue: 'Grand Ballroom',
    total_amount: 8500.00,
    deposit_paid: 4250.00,
    balance_due: 4250.00,
    activities: ['Dinner Service', 'DJ', 'Photo Booth', 'Open Bar'],
    special_requests: 'Kosher meal options, wheelchair accessible',
    notes: 'Final payment due 1 week before event',
    created_at: '2024-11-15T09:00:00Z',
  },
  {
    id: 'EVT-004',
    name: 'Kids Birthday Bash - Tommy',
    type: 'birthday' as const,
    status: 'confirmed' as const,
    start_date: '2025-02-05T15:00:00Z',
    end_date: '2025-02-05T17:00:00Z',
    customer_name: 'Jennifer Davis',
    customer_email: 'jen.davis@email.com',
    customer_phone: '(555) 444-5555',
    attendees: 15,
    venue: 'Party Room B',
    total_amount: 450.00,
    deposit_paid: 450.00,
    balance_due: 0.00,
    activities: ['Arcade', 'Mini Golf', 'Pizza Party'],
    special_requests: 'Peanut allergy - no peanuts anywhere',
    created_at: '2025-01-12T11:20:00Z',
  },
  {
    id: 'EVT-005',
    name: 'Annual Sales Kickoff',
    type: 'corporate' as const,
    status: 'draft' as const,
    start_date: '2025-03-15T09:00:00Z',
    end_date: '2025-03-15T17:00:00Z',
    customer_name: 'Robert Martinez',
    customer_email: 'r.martinez@salesinc.com',
    customer_phone: '(555) 555-6666',
    attendees: 80,
    venue: 'Conference Center + Activities',
    total_amount: 5200.00,
    deposit_paid: 0.00,
    balance_due: 5200.00,
    activities: ['Conference Setup', 'Lunch Catering', 'Team Activities', 'Awards Ceremony'],
    special_requests: 'Need projector, stage, microphones',
    notes: 'Waiting for final headcount',
    created_at: '2025-01-14T16:45:00Z',
  },
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const upcoming = searchParams.get('upcoming');

    try {
      const filters: Record<string, any> = {};
      if (status) filters.status = status;

      const data = await frappeClient.getList('Event', {
        fields: [
          'name as id',
          'event_name as name',
          'event_type as type',
          'status',
          'start_date',
          'end_date',
          'customer_name',
          'customer_email',
          'customer_phone',
          'attendees',
          'venue',
          'total_amount',
          'deposit_paid',
          'balance_due',
          'activities',
          'special_requests',
          'notes',
          'creation as created_at',
          'modified as updated_at',
        ],
        filters,
        limit: 1000,
      });

      return NextResponse.json(data);
    } catch (frappeError) {
      console.warn('Frappe unavailable, using mock data:', frappeError);
      
      let filteredEvents = [...mockEvents];

      if (status) {
        filteredEvents = filteredEvents.filter((e) => e.status === status);
      }

      if (upcoming === 'true') {
        const now = new Date();
        filteredEvents = filteredEvents.filter((e) => new Date(e.start_date) > now);
      }

      return NextResponse.json(filteredEvents);
    }
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    try {
      const data = await frappeClient.createDoc('Event', {
        event_name: body.name,
        event_type: body.type,
        status: body.status || 'draft',
        start_date: body.start_date,
        end_date: body.end_date,
        customer_name: body.customer_name,
        customer_email: body.customer_email,
        customer_phone: body.customer_phone,
        attendees: body.attendees,
        venue: body.venue,
        total_amount: body.total_amount,
        deposit_paid: body.deposit_paid || 0,
        balance_due: body.total_amount - (body.deposit_paid || 0),
        activities: body.activities || [],
        special_requests: body.special_requests,
        notes: body.notes,
      });

      return NextResponse.json(data, { status: 201 });
    } catch (frappeError) {
      console.warn('Frappe unavailable, using mock response:', frappeError);
      
      const newEvent = {
        id: `EVT-${Date.now().toString().slice(-6)}`,
        ...body,
        balance_due: body.total_amount - (body.deposit_paid || 0),
        created_at: new Date().toISOString(),
      };

      return NextResponse.json(newEvent, { status: 201 });
    }
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    );
  }
}

