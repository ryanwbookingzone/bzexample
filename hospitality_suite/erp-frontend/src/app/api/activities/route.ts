import { NextRequest, NextResponse } from 'next/server';
import frappeClient, { isFrappeAvailable } from '@/lib/frappe-client';

/**
 * GET /api/activities
 * Fetch all activities (public endpoint - no auth required)
 * 
 * Query Parameters:
 * - type: Filter by activity type (Skating, Bowling, Arcade, etc.)
 * - is_active: Filter by active status (true/false)
 */
export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get('type');
    const isActive = searchParams.get('is_active');

    // Try to fetch from Frappe first
    const useFrappe = await isFrappeAvailable();
    let activities = [];

    if (useFrappe) {
      try {
        // Build filters
        const filters: Record<string, any> = {};
        if (type) filters.activity_type = type;
        if (isActive) filters.is_active = isActive === 'true' ? 1 : 0;

        // Fetch from Frappe
        const frappeData = await frappeClient.getList('Activity', {
          fields: ['*'],
          filters,
          orderBy: 'activity_name asc',
        });

        activities = frappeData;
      } catch (error) {
        console.error('Failed to fetch from Frappe, using mock data:', error);
      }
    }

    // If Frappe is not available or fetch failed, use mock data
    if (activities.length === 0) {
      const mockActivities = [
      {
        name: 'ACT-001',
        activity_name: 'Roller Skating Session',
        activity_type: 'Skating',
        description: '2 hours of unlimited skating fun! Perfect for all ages.',
        price_type: 'per_person',
        base_price: 15.00,
        duration: 120,
        min_guests: 1,
        max_guests: 50,
        requires_waiver: true,
        image_url: 'https://images.unsplash.com/photo-skating.jpg',
        is_active: true,
        availability: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: true,
          sunday: true,
        },
      },
      {
        name: 'ACT-002',
        activity_name: 'Bowling Lane (1 Hour)',
        activity_type: 'Bowling',
        description: 'Reserve a private bowling lane for your group.',
        price_type: 'per_hour',
        base_price: 40.00,
        duration: 60,
        min_guests: 1,
        max_guests: 6,
        requires_waiver: false,
        image_url: 'https://images.unsplash.com/photo-bowling.jpg',
        is_active: true,
        availability: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: true,
          sunday: true,
        },
      },
      {
        name: 'ACT-003',
        activity_name: 'Arcade Game Card ($25)',
        activity_type: 'Arcade',
        description: '220 game credits - plays 20-30 games on average.',
        price_type: 'flat',
        base_price: 25.00,
        duration: 0,
        min_guests: 1,
        max_guests: 100,
        requires_waiver: false,
        image_url: 'https://images.unsplash.com/photo-arcade.jpg',
        is_active: true,
        availability: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: true,
          sunday: true,
        },
      },
      {
        name: 'ACT-004',
        activity_name: 'Laser Tag Mission',
        activity_type: 'Laser Tag',
        description: '15-minute adrenaline-pumping laser tag battle.',
        price_type: 'per_person',
        base_price: 12.00,
        duration: 15,
        min_guests: 2,
        max_guests: 20,
        requires_waiver: true,
        image_url: 'https://images.unsplash.com/photo-lasertag.jpg',
        is_active: true,
        availability: {
          monday: false,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: true,
          sunday: true,
        },
      },
      {
        name: 'ACT-005',
        activity_name: 'Birthday Party Package (Basic)',
        activity_type: 'Party',
        description: '2 hours of skating + party room + pizza for 10 guests.',
        price_type: 'flat',
        base_price: 299.00,
        duration: 120,
        min_guests: 10,
        max_guests: 15,
        requires_waiver: true,
        image_url: 'https://images.unsplash.com/photo-party.jpg',
        is_active: true,
        availability: {
          monday: false,
          tuesday: false,
          wednesday: false,
          thursday: false,
          friday: true,
          saturday: true,
          sunday: true,
        },
      },
      {
        name: 'ACT-006',
        activity_name: 'Axe Throwing (30 min)',
        activity_type: 'Other',
        description: '30 minutes of supervised axe throwing for 2-6 people.',
        price_type: 'per_hour',
        base_price: 50.00,
        duration: 30,
        min_guests: 2,
        max_guests: 6,
        requires_waiver: true,
        image_url: 'https://images.unsplash.com/photo-axe-throwing.jpg',
        is_active: false, // Currently inactive
        availability: {
          monday: false,
          tuesday: false,
          wednesday: false,
          thursday: true,
          friday: true,
          saturday: true,
          sunday: false,
        },
      },
      ];

      // Apply filters to mock data
      let filteredActivities = mockActivities;

      if (type) {
        filteredActivities = filteredActivities.filter(a => a.activity_type === type);
      }

      if (isActive !== null && isActive !== undefined) {
        const isActiveBoolean = isActive === 'true';
        filteredActivities = filteredActivities.filter(a => a.is_active === isActiveBoolean);
      }

      activities = filteredActivities;
    }

    return NextResponse.json({
      data: activities,
      meta: {
        total: activities.length,
        source: useFrappe && activities.length > 0 ? 'frappe' : 'mock',
      },
    });
  } catch (error: any) {
    console.error('Error fetching activities:', error);
    return NextResponse.json(
      { error: 'Failed to fetch activities', details: error.message },
      { status: 500 }
    );
  }
}

