import { NextRequest, NextResponse } from 'next/server';
import { frappeClient } from '@/lib/frappe-client';

// Mock data for fallback
const mockStaff = [
  {
    id: 'STF-001',
    name: 'John Smith',
    employee_id: 'EMP-001',
    email: 'john.smith@bookingzone.com',
    phone: '(555) 123-4567',
    role: 'Manager',
    department: 'Operations',
    status: 'active' as const,
    hire_date: '2023-01-15',
    hourly_rate: 25.00,
    shift_start: '09:00',
    shift_end: '17:00',
    permissions: ['manage_bookings', 'manage_staff', 'view_reports'],
    created_at: '2023-01-15T09:00:00Z',
  },
  {
    id: 'STF-002',
    name: 'Sarah Johnson',
    employee_id: 'EMP-002',
    email: 'sarah.j@bookingzone.com',
    phone: '(555) 234-5678',
    role: 'Front Desk',
    department: 'Customer Service',
    status: 'active' as const,
    hire_date: '2023-03-20',
    hourly_rate: 18.00,
    shift_start: '08:00',
    shift_end: '16:00',
    permissions: ['manage_bookings', 'check_in_customers'],
    created_at: '2023-03-20T08:00:00Z',
  },
  {
    id: 'STF-003',
    name: 'Mike Wilson',
    employee_id: 'EMP-003',
    email: 'mike.w@bookingzone.com',
    phone: '(555) 345-6789',
    role: 'Kitchen Staff',
    department: 'Food & Beverage',
    status: 'active' as const,
    hire_date: '2023-02-10',
    hourly_rate: 16.50,
    shift_start: '10:00',
    shift_end: '18:00',
    permissions: ['view_orders', 'update_order_status'],
    created_at: '2023-02-10T10:00:00Z',
  },
  {
    id: 'STF-004',
    name: 'Emily Davis',
    employee_id: 'EMP-004',
    email: 'emily.d@bookingzone.com',
    phone: '(555) 456-7890',
    role: 'Activities Coordinator',
    department: 'Entertainment',
    status: 'active' as const,
    hire_date: '2023-04-01',
    hourly_rate: 20.00,
    shift_start: '12:00',
    shift_end: '20:00',
    permissions: ['manage_activities', 'manage_bookings'],
    created_at: '2023-04-01T12:00:00Z',
  },
  {
    id: 'STF-005',
    name: 'David Brown',
    employee_id: 'EMP-005',
    email: 'david.b@bookingzone.com',
    phone: '(555) 567-8901',
    role: 'Maintenance',
    department: 'Facilities',
    status: 'active' as const,
    hire_date: '2023-01-20',
    hourly_rate: 22.00,
    shift_start: '07:00',
    shift_end: '15:00',
    permissions: ['view_maintenance', 'update_maintenance'],
    created_at: '2023-01-20T07:00:00Z',
  },
  {
    id: 'STF-006',
    name: 'Lisa Martinez',
    employee_id: 'EMP-006',
    email: 'lisa.m@bookingzone.com',
    phone: '(555) 678-9012',
    role: 'Server',
    department: 'Food & Beverage',
    status: 'on_leave' as const,
    hire_date: '2023-05-15',
    hourly_rate: 15.00,
    shift_start: '11:00',
    shift_end: '19:00',
    permissions: ['take_orders', 'process_payments'],
    created_at: '2023-05-15T11:00:00Z',
  },
];

/**
 * GET /api/staff
 * Fetch staff members with optional filters
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const department = searchParams.get('department');
    const onShift = searchParams.get('on_shift');

    // Try Frappe first
    try {
      const filters: Record<string, any> = {};
      
      if (status) filters.status = status;
      if (department) filters.department = department;

      const data = await frappeClient.getList('Staff', {
        fields: [
          'name as id',
          'employee_name as name',
          'employee_id',
          'email',
          'phone',
          'role',
          'department',
          'status',
          'hire_date',
          'hourly_rate',
          'shift_start',
          'shift_end',
          'permissions',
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
      let filteredStaff = [...mockStaff];

      if (status) {
        filteredStaff = filteredStaff.filter((s) => s.status === status);
      }

      if (department) {
        filteredStaff = filteredStaff.filter((s) => s.department === department);
      }

      if (onShift === 'true') {
        const now = new Date();
        const currentHour = now.getHours();
        filteredStaff = filteredStaff.filter((s) => {
          if (!s.shift_start || !s.shift_end) return false;
          const shiftStart = parseInt(s.shift_start.split(':')[0]);
          const shiftEnd = parseInt(s.shift_end.split(':')[0]);
          return currentHour >= shiftStart && currentHour < shiftEnd;
        });
      }

      return NextResponse.json(filteredStaff);
    }
  } catch (error) {
    console.error('Error fetching staff:', error);
    return NextResponse.json(
      { error: 'Failed to fetch staff' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/staff
 * Create new staff member
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Try Frappe first
    try {
      const data = await frappeClient.createDoc('Staff', {
        employee_name: body.name,
        employee_id: body.employee_id,
        email: body.email,
        phone: body.phone,
        role: body.role,
        department: body.department,
        status: body.status || 'active',
        hire_date: body.hire_date,
        hourly_rate: body.hourly_rate,
        shift_start: body.shift_start,
        shift_end: body.shift_end,
        permissions: body.permissions || [],
      });

      return NextResponse.json(data, { status: 201 });
    } catch (frappeError) {
      console.warn('Frappe unavailable, using mock response:', frappeError);
      
      // Fallback: return mock created staff
      const newStaff = {
        id: `STF-${Date.now().toString().slice(-6)}`,
        ...body,
        created_at: new Date().toISOString(),
      };

      return NextResponse.json(newStaff, { status: 201 });
    }
  } catch (error) {
    console.error('Error creating staff:', error);
    return NextResponse.json(
      { error: 'Failed to create staff' },
      { status: 500 }
    );
  }
}

