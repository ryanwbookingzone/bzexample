import { NextRequest, NextResponse } from 'next/server';

// Mock data - replace with actual Frappe API calls
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const date = searchParams.get('date');
  const resourceTypes = searchParams.get('resource_types')?.split(',') || [];

  try {
    // TODO: Replace with actual Frappe API call
    // const response = await fetch('http://localhost:8000/api/resource/Booking', {
    //   headers: { 'Authorization': `token ${process.env.FRAPPE_API_KEY}` }
    // });

    // Mock unified calendar data
    const mockBookings = [
      {
        id: 'BK-2025-001',
        customerName: 'John Smith',
        serviceCategory: 'Bowling',
        resourceType: 'LANE',
        resourceName: 'Lane 5',
        startTime: `${date}T18:00:00`,
        endTime: `${date}T20:00:00`,
        status: 'Confirmed',
        totalAmount: 60.00,
      },
      {
        id: 'BK-2025-002',
        customerName: 'Sarah Johnson',
        serviceCategory: 'Restaurant',
        resourceType: 'TABLE',
        resourceName: 'Table 12',
        startTime: `${date}T19:00:00`,
        endTime: `${date}T20:30:00`,
        status: 'Confirmed',
        totalAmount: 85.50,
      },
      {
        id: 'BK-2025-003',
        customerName: 'Mike Davis',
        serviceCategory: 'Hotel',
        resourceType: 'ROOM',
        resourceName: 'Room 305',
        startTime: `${date}T15:00:00`,
        endTime: `${date}T11:00:00`,
        status: 'Checked In',
        totalAmount: 150.00,
      },
    ];

    // Filter by resource types if specified
    const filteredBookings = resourceTypes.length > 0
      ? mockBookings.filter(b => resourceTypes.includes(b.resourceType))
      : mockBookings;

    return NextResponse.json({
      success: true,
      data: filteredBookings,
      meta: {
        date,
        resourceTypes: resourceTypes.length > 0 ? resourceTypes : ['ALL'],
        totalBookings: filteredBookings.length,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch calendar data' },
      { status: 500 }
    );
  }
}

