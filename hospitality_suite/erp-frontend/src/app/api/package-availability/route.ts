import { NextRequest, NextResponse } from 'next/server';
import { frappeClient } from '@/lib/frappe-client';

/**
 * Package Availability API
 * Manages bulk opening/closing of birthday party packages and event tickets
 */

export interface PackageAvailabilitySlot {
  id?: string;
  package_id: string;
  package_name: string;
  date: string; // YYYY-MM-DD
  start_time: string; // HH:mm
  end_time: string; // HH:mm
  max_bookings: number;
  current_bookings: number;
  is_available: boolean;
  price: number;
  venue?: string;
  created_at?: string;
  updated_at?: string;
}

/**
 * GET /api/package-availability
 * Fetch available slots for packages
 * 
 * Query Parameters:
 * - start_date: Start date (YYYY-MM-DD)
 * - end_date: End date (YYYY-MM-DD)
 * - package_id: Filter by specific package
 * - is_available: Filter by availability (true/false)
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const startDate = searchParams.get('start_date');
    const endDate = searchParams.get('end_date');
    const packageId = searchParams.get('package_id');
    const isAvailable = searchParams.get('is_available');

    try {
      // Build filters
      const filters: Record<string, any> = {};
      if (startDate) filters.date = ['>=', startDate];
      if (endDate && !startDate) filters.date = ['<=', endDate];
      if (startDate && endDate) filters.date = ['between', [startDate, endDate]];
      if (packageId) filters.package_id = packageId;
      if (isAvailable !== null) filters.is_available = isAvailable === 'true' ? 1 : 0;

      const slots = await frappeClient.getList('Package Availability Slot', {
        fields: ['*'],
        filters,
        orderBy: 'date asc, start_time asc',
      });

      return NextResponse.json({
        data: slots,
        meta: {
          total: slots.length,
          source: 'frappe',
        },
      });
    } catch (frappeError) {
      console.warn('Frappe unavailable, using mock response:', frappeError);
      
      // Mock data for demo
      const mockSlots: PackageAvailabilitySlot[] = [
        {
          id: 'SLOT-001',
          package_id: 'ACT-005',
          package_name: 'Birthday Party Package (Basic)',
          date: '2025-01-25',
          start_time: '12:30',
          end_time: '15:00',
          max_bookings: 3,
          current_bookings: 1,
          is_available: true,
          price: 299.00,
          venue: 'Party Room A',
          created_at: new Date().toISOString(),
        },
        {
          id: 'SLOT-002',
          package_id: 'ACT-005',
          package_name: 'Birthday Party Package (Basic)',
          date: '2025-01-25',
          start_time: '15:30',
          end_time: '18:00',
          max_bookings: 3,
          current_bookings: 0,
          is_available: true,
          price: 299.00,
          venue: 'Party Room A',
          created_at: new Date().toISOString(),
        },
      ];

      return NextResponse.json({
        data: mockSlots,
        meta: {
          total: mockSlots.length,
          source: 'mock',
        },
      });
    }
  } catch (error: any) {
    console.error('Error fetching package availability:', error);
    return NextResponse.json(
      { error: 'Failed to fetch package availability', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * POST /api/package-availability/bulk-open
 * Bulk open multiple package slots
 * 
 * Body:
 * {
 *   dates: ['2025-01-25', '2025-01-26'],
 *   time_ranges: [
 *     { start: '12:30', end: '15:00' },
 *     { start: '15:30', end: '18:00' }
 *   ],
 *   packages: [
 *     { id: 'ACT-005', name: 'Birthday Party Package (Basic)', price: 299 }
 *   ],
 *   max_bookings_per_slot: 3,
 *   venue: 'Party Room A'
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { dates, time_ranges, packages, max_bookings_per_slot = 3, venue } = body;

    // Validation
    if (!dates || !Array.isArray(dates) || dates.length === 0) {
      return NextResponse.json(
        { error: 'dates array is required' },
        { status: 400 }
      );
    }

    if (!time_ranges || !Array.isArray(time_ranges) || time_ranges.length === 0) {
      return NextResponse.json(
        { error: 'time_ranges array is required' },
        { status: 400 }
      );
    }

    if (!packages || !Array.isArray(packages) || packages.length === 0) {
      return NextResponse.json(
        { error: 'packages array is required' },
        { status: 400 }
      );
    }

    const createdSlots: PackageAvailabilitySlot[] = [];
    let totalCreated = 0;

    try {
      // Create slots for each combination of date, time range, and package
      for (const date of dates) {
        for (const timeRange of time_ranges) {
          for (const pkg of packages) {
            const slot = {
              package_id: pkg.id,
              package_name: pkg.name,
              date: date,
              start_time: timeRange.start,
              end_time: timeRange.end,
              max_bookings: max_bookings_per_slot,
              current_bookings: 0,
              is_available: true,
              price: pkg.price,
              venue: venue || 'TBD',
            };

            try {
              const created = await frappeClient.createDoc('Package Availability Slot', slot);
              createdSlots.push(created);
              totalCreated++;
            } catch (err) {
              console.error('Error creating slot:', err);
              // Continue with other slots even if one fails
            }
          }
        }
      }

      return NextResponse.json({
        success: true,
        message: `Successfully opened ${totalCreated} package slot(s)`,
        data: createdSlots,
        meta: {
          total_created: totalCreated,
          dates: dates.length,
          time_ranges: time_ranges.length,
          packages: packages.length,
        },
      }, { status: 201 });
    } catch (frappeError) {
      console.warn('Frappe unavailable, using mock response:', frappeError);
      
      // Mock response for demo
      const mockSlots: PackageAvailabilitySlot[] = [];
      for (const date of dates) {
        for (const timeRange of time_ranges) {
          for (const pkg of packages) {
            mockSlots.push({
              id: `SLOT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              package_id: pkg.id,
              package_name: pkg.name,
              date: date,
              start_time: timeRange.start,
              end_time: timeRange.end,
              max_bookings: max_bookings_per_slot,
              current_bookings: 0,
              is_available: true,
              price: pkg.price,
              venue: venue || 'TBD',
              created_at: new Date().toISOString(),
            });
            totalCreated++;
          }
        }
      }

      return NextResponse.json({
        success: true,
        message: `Successfully opened ${totalCreated} package slot(s) (mock mode)`,
        data: mockSlots,
        meta: {
          total_created: totalCreated,
          dates: dates.length,
          time_ranges: time_ranges.length,
          packages: packages.length,
          source: 'mock',
        },
      }, { status: 201 });
    }
  } catch (error: any) {
    console.error('Error bulk opening packages:', error);
    return NextResponse.json(
      { error: 'Failed to bulk open packages', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/package-availability/:id
 * Update a specific slot (close, change max bookings, etc.)
 */
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { slot_id, updates } = body;

    if (!slot_id) {
      return NextResponse.json(
        { error: 'slot_id is required' },
        { status: 400 }
      );
    }

    try {
      const updated = await frappeClient.updateDoc('Package Availability Slot', slot_id, updates);
      
      return NextResponse.json({
        success: true,
        message: 'Slot updated successfully',
        data: updated,
      });
    } catch (frappeError) {
      console.warn('Frappe unavailable, using mock response:', frappeError);
      
      return NextResponse.json({
        success: true,
        message: 'Slot updated successfully (mock mode)',
        data: { ...updates, id: slot_id, updated_at: new Date().toISOString() },
      });
    }
  } catch (error: any) {
    console.error('Error updating slot:', error);
    return NextResponse.json(
      { error: 'Failed to update slot', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/package-availability/:id
 * Delete a specific slot
 */
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const slotId = searchParams.get('id');

    if (!slotId) {
      return NextResponse.json(
        { error: 'slot_id is required' },
        { status: 400 }
      );
    }

    try {
      await frappeClient.deleteDoc('Package Availability Slot', slotId);
      
      return NextResponse.json({
        success: true,
        message: 'Slot deleted successfully',
      });
    } catch (frappeError) {
      console.warn('Frappe unavailable, using mock response:', frappeError);
      
      return NextResponse.json({
        success: true,
        message: 'Slot deleted successfully (mock mode)',
      });
    }
  } catch (error: any) {
    console.error('Error deleting slot:', error);
    return NextResponse.json(
      { error: 'Failed to delete slot', details: error.message },
      { status: 500 }
    );
  }
}

