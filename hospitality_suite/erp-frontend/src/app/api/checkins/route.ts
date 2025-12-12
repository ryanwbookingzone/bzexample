/**
 * Check-ins API Route
 * GET /api/checkins - List check-ins with optional filters
 * POST /api/checkins - Create new check-in
 */

import { NextRequest, NextResponse } from 'next/server';
import frappeClient, { isFrappeAvailable } from '@/lib/frappe-client';

// Mock check-in data (fallback if Frappe is not available)
const mockCheckins = [
  {
    id: 'checkin-001',
    booking_id: 'booking-001',
    booking_number: 'BK-2025-001',
    customer_name: 'John Smith',
    activity_name: 'Bowling - 2 Hours',
    check_in_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    status: 'Checked In',
    guests_checked_in: 4,
    total_guests: 4,
    lane_number: 'Lane 5',
    equipment_issued: '4 pairs of shoes (sizes 9, 10, 11, 8)',
  },
  {
    id: 'checkin-002',
    booking_id: 'booking-002',
    booking_number: 'BK-2025-002',
    customer_name: 'Sarah Johnson',
    activity_name: 'Skating - 1 Hour',
    check_in_time: new Date(Date.now() - 45 * 60 * 1000).toISOString(), // 45 min ago
    status: 'Checked In',
    guests_checked_in: 2,
    total_guests: 2,
    equipment_issued: '2 pairs of skates (sizes 7, 9)',
  },
  {
    id: 'checkin-003',
    booking_id: 'booking-003',
    booking_number: 'BK-2025-003',
    customer_name: 'Michael Brown',
    activity_name: 'Axe Throwing - 1 Hour',
    check_in_time: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
    status: 'Completed',
    guests_checked_in: 6,
    total_guests: 6,
    lane_number: 'Bay 2',
    equipment_issued: 'Safety briefing completed',
  },
  {
    id: 'checkin-004',
    booking_id: 'booking-004',
    booking_number: 'BK-2025-004',
    customer_name: 'Emily Davis',
    activity_name: 'Arcade - Unlimited',
    check_in_time: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 min ago
    status: 'Checked In',
    guests_checked_in: 3,
    total_guests: 3,
    equipment_issued: 'Game cards issued (3x $25)',
  },
  {
    id: 'checkin-005',
    booking_id: 'booking-005',
    booking_number: 'BK-2025-005',
    customer_name: 'David Wilson',
    activity_name: 'Laser Tag - 2 Games',
    check_in_time: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    status: 'Completed',
    guests_checked_in: 8,
    total_guests: 8,
    equipment_issued: 'Vests and guns issued',
  },
  {
    id: 'checkin-006',
    booking_id: 'booking-006',
    booking_number: 'BK-2025-006',
    customer_name: 'Jessica Martinez',
    activity_name: 'Restaurant - Dinner',
    check_in_time: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    status: 'Checked In',
    guests_checked_in: 4,
    total_guests: 4,
    table_number: 'Table 12',
    equipment_issued: 'Menus provided',
  },
  {
    id: 'checkin-007',
    booking_id: 'booking-007',
    booking_number: 'BK-2025-007',
    customer_name: 'Robert Taylor',
    activity_name: 'Bowling - 1 Hour',
    check_in_time: new Date().toISOString().split('T')[0] + 'T14:00:00Z', // Today 2pm
    status: 'No Show',
    guests_checked_in: 0,
    total_guests: 6,
    lane_number: 'Lane 8',
    equipment_issued: null,
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const date = searchParams.get('date');
    const limit = searchParams.get('limit');

    // Try to fetch from Frappe first
    const useFrappe = await isFrappeAvailable();
    let checkins = [];

    if (useFrappe) {
      try {
        // Build filters
        const filters: Record<string, any> = {};
        if (status) filters.status = status;
        if (date) filters.check_in_date = date;

        // Fetch from Frappe
        const frappeData = await frappeClient.getList('Check In', {
          fields: ['*'],
          filters,
          limit: limit ? parseInt(limit) : 100,
          orderBy: 'check_in_time desc',
        });

        checkins = frappeData;
      } catch (error) {
        console.error('Failed to fetch from Frappe, using mock data:', error);
      }
    }

    // If Frappe is not available or fetch failed, use mock data
    if (checkins.length === 0) {
      let filteredCheckins = [...mockCheckins];

      // Filter by status
      if (status) {
        filteredCheckins = filteredCheckins.filter(c => c.status === status);
      }

      // Filter by date
      if (date) {
        filteredCheckins = filteredCheckins.filter(c => 
          c.check_in_time.startsWith(date)
        );
      }

      // Limit results
      if (limit) {
        filteredCheckins = filteredCheckins.slice(0, parseInt(limit));
      }

      // Sort by check-in time (most recent first)
      filteredCheckins.sort((a, b) => 
        new Date(b.check_in_time).getTime() - new Date(a.check_in_time).getTime()
      );

      checkins = filteredCheckins;
    }

    return NextResponse.json({ 
      data: checkins,
      total: checkins.length,
      source: useFrappe && checkins.length > 0 ? 'frappe' : 'mock',
    });
  } catch (error) {
    console.error('Error fetching check-ins:', error);
    return NextResponse.json(
      { error: 'Failed to fetch check-ins' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.booking_id || !body.guests_checked_in) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create new check-in
    const newCheckin = {
      id: `checkin-${Date.now()}`,
      check_in_time: new Date().toISOString(),
      status: 'Checked In',
      ...body,
    };

    // In production, this would save to Frappe:
    // const response = await fetch(`${process.env.FRAPPE_API_URL}/api/resource/Check In`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(newCheckin),
    // });

    return NextResponse.json({ 
      data: newCheckin,
      message: 'Check-in created successfully',
    });
  } catch (error) {
    console.error('Error creating check-in:', error);
    return NextResponse.json(
      { error: 'Failed to create check-in' },
      { status: 500 }
    );
  }
}

