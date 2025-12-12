import { NextRequest, NextResponse } from 'next/server';
import frappeClient, { isFrappeAvailable } from '@/lib/frappe-client';

/**
 * GET /api/addons
 * Fetch all add-ons (public endpoint - no auth required)
 * 
 * Query Parameters:
 * - category: Filter by category (Equipment, Food, Beverage, Extras)
 * - is_active: Filter by active status (true/false)
 */
export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    const isActive = searchParams.get('is_active');

    // Try to fetch from Frappe first
    const useFrappe = await isFrappeAvailable();
    let addons = [];

    if (useFrappe) {
      try {
        // Build filters
        const filters: Record<string, any> = {};
        if (category) filters.category = category;
        if (isActive) filters.is_active = isActive === 'true' ? 1 : 0;

        // Fetch from Frappe
        const frappeData = await frappeClient.getList('Addon', {
          fields: ['*'],
          filters,
          orderBy: 'addon_name asc',
        });

        addons = frappeData;
      } catch (error) {
        console.error('Failed to fetch from Frappe, using mock data:', error);
      }
    }

    // If Frappe is not available or fetch failed, use mock data
    if (addons.length === 0) {
      const mockAddons = [
      {
        name: 'ADDON-001',
        addon_name: 'Skate Rentals',
        category: 'Equipment',
        description: 'Roller skate rental - all sizes available',
        price: 5.00,
        is_active: true,
        requires_quantity: true,
        max_quantity: 20,
        image_url: '/images/skates.jpg',
      },
      {
        name: 'ADDON-002',
        addon_name: 'Bowling Shoe Rental',
        category: 'Equipment',
        description: 'Bowling shoes - required for lane use',
        price: 5.00,
        is_active: true,
        requires_quantity: true,
        max_quantity: 10,
        image_url: '/images/bowling-shoes.jpg',
      },
      {
        name: 'ADDON-003',
        addon_name: 'Large Pizza',
        category: 'Food',
        description: 'Large 16" pizza with choice of toppings',
        price: 18.00,
        is_active: true,
        requires_quantity: true,
        max_quantity: 10,
        image_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=256&h=256&fit=crop',
      },
      {
        name: 'ADDON-004',
        addon_name: 'Chicken Wings (12 pc)',
        category: 'Food',
        description: '12 pieces of buffalo or BBQ wings',
        price: 14.00,
        is_active: true,
        requires_quantity: true,
        max_quantity: 10,
        image_url: '/images/wings.jpg',
      },
      {
        name: 'ADDON-005',
        addon_name: 'Nachos Grande',
        category: 'Food',
        description: 'Large nachos with cheese, jalapeños, and sour cream',
        price: 12.00,
        is_active: true,
        requires_quantity: true,
        max_quantity: 10,
        image_url: '/images/nachos.jpg',
      },
      {
        name: 'ADDON-006',
        addon_name: 'Unlimited Soda',
        category: 'Beverage',
        description: 'All-you-can-drink soda fountain access',
        price: 4.00,
        is_active: true,
        requires_quantity: true,
        max_quantity: 50,
        image_url: '/images/soda.jpg',
      },
      {
        name: 'ADDON-007',
        addon_name: 'Bottled Water',
        category: 'Beverage',
        description: '16oz bottled water',
        price: 2.00,
        is_active: true,
        requires_quantity: true,
        max_quantity: 50,
        image_url: '/images/water.jpg',
      },
      {
        name: 'ADDON-008',
        addon_name: 'Energy Drink',
        category: 'Beverage',
        description: 'Assorted energy drinks',
        price: 3.50,
        is_active: true,
        requires_quantity: true,
        max_quantity: 20,
        image_url: '/images/energy-drink.jpg',
      },
      {
        name: 'ADDON-009',
        addon_name: 'Birthday Cake',
        category: 'Extras',
        description: 'Custom birthday cake (serves 10-12)',
        price: 30.00,
        is_active: true,
        requires_quantity: false,
        max_quantity: 1,
        image_url: '/images/cake.jpg',
      },
      {
        name: 'ADDON-010',
        addon_name: 'Balloon Decorations',
        category: 'Extras',
        description: 'Party balloon package with banner',
        price: 25.00,
        is_active: true,
        requires_quantity: false,
        max_quantity: 1,
        image_url: '/images/balloons.jpg',
      },
      {
        name: 'ADDON-011',
        addon_name: 'Party Favors Pack',
        category: 'Extras',
        description: 'Goodie bags for 10 guests',
        price: 35.00,
        is_active: true,
        requires_quantity: true,
        max_quantity: 5,
        image_url: '/images/party-favors.jpg',
      },
      {
        name: 'ADDON-012',
        addon_name: 'VIP Party Room',
        category: 'Extras',
        description: 'Private party room with decorations (2 hours)',
        price: 75.00,
        is_active: true,
        requires_quantity: false,
        max_quantity: 1,
        image_url: '/images/party-room.jpg',
      },
      ];

      // Apply filters to mock data
      let filteredAddons = mockAddons;

      if (category) {
        filteredAddons = filteredAddons.filter(a => a.category === category);
      }

      if (isActive !== null && isActive !== undefined) {
        const isActiveBoolean = isActive === 'true';
        filteredAddons = filteredAddons.filter(a => a.is_active === isActiveBoolean);
      }

      addons = filteredAddons;
    }

    return NextResponse.json({
      data: addons,
      meta: {
        total: addons.length,
        source: useFrappe && addons.length > 0 ? 'frappe' : 'mock',
      },
    });
  } catch (error: any) {
    console.error('Error fetching add-ons:', error);
    return NextResponse.json(
      { error: 'Failed to fetch add-ons', details: error.message },
      { status: 500 }
    );
  }
}

