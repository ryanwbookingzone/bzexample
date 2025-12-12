import { NextRequest, NextResponse } from 'next/server';
import { frappeClient } from '@/lib/frappe-client';

// Mock data for fallback
const mockCustomers = [
  {
    id: 'CUST-001',
    name: 'Alice Johnson',
    email: 'alice.j@email.com',
    phone: '(555) 111-2222',
    status: 'vip' as const,
    total_bookings: 45,
    total_spent: 5420.50,
    loyalty_points: 2150,
    last_visit: '2025-01-15',
    join_date: '2023-06-12',
    birthday: '1985-03-22',
    preferences: ['Bowling', 'Arcade'],
    notes: 'Prefers lane 5-8. Always orders pizza.',
    created_at: '2023-06-12T10:00:00Z',
  },
  {
    id: 'CUST-002',
    name: 'Bob Smith',
    email: 'bob.smith@email.com',
    phone: '(555) 222-3333',
    status: 'active' as const,
    total_bookings: 12,
    total_spent: 890.00,
    loyalty_points: 450,
    last_visit: '2025-01-10',
    join_date: '2024-02-20',
    birthday: '1990-07-15',
    preferences: ['Axe Throwing'],
    created_at: '2024-02-20T14:30:00Z',
  },
  {
    id: 'CUST-003',
    name: 'Carol White',
    email: 'carol.w@email.com',
    phone: '(555) 333-4444',
    status: 'active' as const,
    total_bookings: 8,
    total_spent: 650.75,
    loyalty_points: 320,
    last_visit: '2025-01-08',
    join_date: '2024-05-10',
    preferences: ['Party Rooms', 'Food & Beverage'],
    created_at: '2024-05-10T09:15:00Z',
  },
  {
    id: 'CUST-004',
    name: 'David Brown',
    email: 'david.b@email.com',
    phone: '(555) 444-5555',
    status: 'vip' as const,
    total_bookings: 32,
    total_spent: 3250.00,
    loyalty_points: 1580,
    last_visit: '2025-01-16',
    join_date: '2023-09-05',
    birthday: '1982-11-30',
    preferences: ['Bowling', 'Laser Tag', 'VIP Lounge'],
    notes: 'Corporate events organizer. Negotiated rate discount.',
    created_at: '2023-09-05T11:20:00Z',
  },
  {
    id: 'CUST-005',
    name: 'Eva Martinez',
    email: 'eva.m@email.com',
    phone: '(555) 555-6666',
    status: 'active' as const,
    total_bookings: 15,
    total_spent: 1120.25,
    loyalty_points: 560,
    last_visit: '2025-01-12',
    join_date: '2024-01-15',
    birthday: '1995-05-18',
    preferences: ['Arcade', 'Mini Golf'],
    created_at: '2024-01-15T16:45:00Z',
  },
  {
    id: 'CUST-006',
    name: 'Frank Wilson',
    email: 'frank.w@email.com',
    phone: '(555) 666-7777',
    status: 'inactive' as const,
    total_bookings: 3,
    total_spent: 185.00,
    loyalty_points: 90,
    last_visit: '2024-08-20',
    join_date: '2024-07-01',
    created_at: '2024-07-01T13:00:00Z',
  },
];

/**
 * GET /api/customers
 * Fetch customers with optional filters
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const birthdays = searchParams.get('birthdays');

    // Try Frappe first
    try {
      const filters: Record<string, any> = {};
      
      if (status) filters.status = status;

      const data = await frappeClient.getList('Customer', {
        fields: [
          'name as id',
          'customer_name as name',
          'email_id as email',
          'mobile_no as phone',
          'customer_type as status',
          'total_bookings',
          'total_spent',
          'loyalty_points',
          'last_visit_date as last_visit',
          'creation as join_date',
          'birthday',
          'preferences',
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
      
      // Fallback to mock data with filters
      let filteredCustomers = [...mockCustomers];

      if (status) {
        filteredCustomers = filteredCustomers.filter((c) => c.status === status);
      }

      if (birthdays === 'this_month') {
        const currentMonth = new Date().getMonth();
        filteredCustomers = filteredCustomers.filter((c) => {
          if (!c.birthday) return false;
          const birthdayMonth = new Date(c.birthday).getMonth();
          return birthdayMonth === currentMonth;
        });
      }

      return NextResponse.json(filteredCustomers);
    }
  } catch (error) {
    console.error('Error fetching customers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch customers' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/customers
 * Create new customer
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Try Frappe first
    try {
      const data = await frappeClient.createDoc('Customer', {
        customer_name: body.name,
        email_id: body.email,
        mobile_no: body.phone,
        customer_type: body.status || 'active',
        birthday: body.birthday,
        preferences: body.preferences || [],
        notes: body.notes,
      });

      return NextResponse.json(data, { status: 201 });
    } catch (frappeError) {
      console.warn('Frappe unavailable, using mock response:', frappeError);
      
      // Fallback: return mock created customer
      const newCustomer = {
        id: `CUST-${Date.now().toString().slice(-6)}`,
        ...body,
        total_bookings: 0,
        total_spent: 0,
        loyalty_points: 0,
        join_date: new Date().toISOString().split('T')[0],
        created_at: new Date().toISOString(),
      };

      return NextResponse.json(newCustomer, { status: 201 });
    }
  } catch (error) {
    console.error('Error creating customer:', error);
    return NextResponse.json(
      { error: 'Failed to create customer' },
      { status: 500 }
    );
  }
}

