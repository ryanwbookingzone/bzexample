import { NextRequest, NextResponse } from 'next/server';
import { frappeClient } from '@/lib/frappe-client';

const mockTickets = [
  {
    id: 'MNT-001',
    title: 'Bowling Lane 5 Ball Return Jammed',
    description: 'Ball return mechanism is stuck. Balls not returning to players.',
    priority: 'urgent' as const,
    status: 'in_progress' as const,
    category: 'equipment' as const,
    location: 'Bowling Lane 5',
    reported_by: 'Sarah Johnson',
    assigned_to: 'David Brown',
    reported_date: '2025-01-17T10:30:00Z',
    due_date: '2025-01-17T14:00:00Z',
    estimated_cost: 150,
    notes: 'Need to order replacement part',
    created_at: '2025-01-17T10:30:00Z',
  },
  {
    id: 'MNT-002',
    title: 'Air Conditioning Not Working - Party Room A',
    description: 'AC unit not cooling. Room temperature at 78°F.',
    priority: 'high' as const,
    status: 'open' as const,
    category: 'facility' as const,
    location: 'Party Room A',
    reported_by: 'Mike Wilson',
    reported_date: '2025-01-17T09:15:00Z',
    due_date: '2025-01-17T17:00:00Z',
    estimated_cost: 300,
    created_at: '2025-01-17T09:15:00Z',
  },
  {
    id: 'MNT-003',
    title: 'Broken Glass in Arcade Area',
    description: 'Broken bottle near Dance Dance Revolution machine. Safety hazard.',
    priority: 'urgent' as const,
    status: 'completed' as const,
    category: 'safety' as const,
    location: 'Arcade - DDR Area',
    reported_by: 'Emily Davis',
    assigned_to: 'Cleaning Crew',
    reported_date: '2025-01-17T08:45:00Z',
    completed_date: '2025-01-17T09:00:00Z',
    actual_cost: 0,
    notes: 'Cleaned and sanitized. Area safe.',
    created_at: '2025-01-17T08:45:00Z',
  },
  {
    id: 'MNT-004',
    title: 'Restroom Sink Leak',
    description: 'Slow drip from sink faucet in mens restroom.',
    priority: 'medium' as const,
    status: 'open' as const,
    category: 'facility' as const,
    location: "Men's Restroom - Main Floor",
    reported_by: 'John Smith',
    reported_date: '2025-01-16T16:20:00Z',
    due_date: '2025-01-18T17:00:00Z',
    estimated_cost: 75,
    created_at: '2025-01-16T16:20:00Z',
  },
  {
    id: 'MNT-005',
    title: 'Axe Throwing Target Board Replacement',
    description: 'Target board showing excessive wear. Needs replacement.',
    priority: 'medium' as const,
    status: 'open' as const,
    category: 'equipment' as const,
    location: 'Axe Throwing Bay 2',
    reported_by: 'Lisa Martinez',
    reported_date: '2025-01-16T14:00:00Z',
    due_date: '2025-01-19T17:00:00Z',
    estimated_cost: 200,
    notes: 'Target boards on order, arriving Friday',
    created_at: '2025-01-16T14:00:00Z',
  },
  {
    id: 'MNT-006',
    title: 'Kitchen Freezer Temperature Warning',
    description: 'Freezer temperature rising. Currently at 15°F (should be 0°F).',
    priority: 'high' as const,
    status: 'in_progress' as const,
    category: 'equipment' as const,
    location: 'Kitchen - Main Freezer',
    reported_by: 'Mike Wilson',
    assigned_to: 'David Brown',
    reported_date: '2025-01-17T07:30:00Z',
    due_date: '2025-01-17T12:00:00Z',
    estimated_cost: 400,
    notes: 'Compressor making unusual noise. May need replacement.',
    created_at: '2025-01-17T07:30:00Z',
  },
  {
    id: 'MNT-007',
    title: 'Parking Lot Light Out',
    description: 'Light pole #7 in parking lot not working.',
    priority: 'low' as const,
    status: 'open' as const,
    category: 'facility' as const,
    location: 'Parking Lot - Section C',
    reported_by: 'Security',
    reported_date: '2025-01-15T20:00:00Z',
    due_date: '2025-01-20T17:00:00Z',
    estimated_cost: 50,
    created_at: '2025-01-15T20:00:00Z',
  },
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');

    try {
      const filters: Record<string, any> = {};
      if (status) filters.status = status;
      if (priority) filters.priority = priority;

      const data = await frappeClient.getList('Maintenance', {
        fields: [
          'name as id',
          'title',
          'description',
          'priority',
          'status',
          'category',
          'location',
          'reported_by',
          'assigned_to',
          'reported_date',
          'due_date',
          'completed_date',
          'estimated_cost',
          'actual_cost',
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
      
      let filteredTickets = [...mockTickets];

      if (status) {
        filteredTickets = filteredTickets.filter((t) => t.status === status);
      }

      if (priority) {
        filteredTickets = filteredTickets.filter((t) => t.priority === priority);
      }

      return NextResponse.json(filteredTickets);
    }
  } catch (error) {
    console.error('Error fetching maintenance tickets:', error);
    return NextResponse.json(
      { error: 'Failed to fetch maintenance tickets' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    try {
      const data = await frappeClient.createDoc('Maintenance', {
        title: body.title,
        description: body.description,
        priority: body.priority || 'medium',
        status: body.status || 'open',
        category: body.category,
        location: body.location,
        reported_by: body.reported_by,
        assigned_to: body.assigned_to,
        reported_date: body.reported_date || new Date().toISOString(),
        due_date: body.due_date,
        estimated_cost: body.estimated_cost,
        notes: body.notes,
      });

      return NextResponse.json(data, { status: 201 });
    } catch (frappeError) {
      console.warn('Frappe unavailable, using mock response:', frappeError);
      
      const newTicket = {
        id: `MNT-${Date.now().toString().slice(-6)}`,
        ...body,
        status: body.status || 'open',
        priority: body.priority || 'medium',
        reported_date: body.reported_date || new Date().toISOString(),
        created_at: new Date().toISOString(),
      };

      return NextResponse.json(newTicket, { status: 201 });
    }
  } catch (error) {
    console.error('Error creating maintenance ticket:', error);
    return NextResponse.json(
      { error: 'Failed to create maintenance ticket' },
      { status: 500 }
    );
  }
}

