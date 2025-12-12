import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: process.env.MARIADB_HOST || 'localhost',
  port: parseInt(process.env.MARIADB_PORT || '3306'),
  user: process.env.MARIADB_USER || 'root',
  password: process.env.MARIADB_PASSWORD || '',
  database: 'bookingzone',
};

/**
 * GET /api/bookings
 * Fetch bookings with filters
 */
export async function GET(request: NextRequest) {
  let connection;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    const venue_id = searchParams.get('venue_id');
    const date = searchParams.get('date'); // YYYY-MM-DD
    const status = searchParams.get('status');
    const guest_id = searchParams.get('guest_id');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');
    
    connection = await mysql.createConnection(dbConfig);
    
    let query = `
      SELECT 
        b.*,
        g.first_name,
        g.last_name,
        g.email,
        g.phone as guest_phone,
        g.loyalty_tier,
        v.name as venue_name,
        COUNT(DISTINCT bi.id) as item_count,
        GROUP_CONCAT(DISTINCT bi.product_name SEPARATOR ', ') as products
      FROM bookings b
      LEFT JOIN guests g ON b.guest_id = g.id
      LEFT JOIN venues v ON b.venue_id = v.id
      LEFT JOIN booking_items bi ON b.id = bi.booking_id
      WHERE 1=1
    `;
    
    const params: any[] = [];
    
    if (venue_id) {
      query += ` AND b.venue_id = ?`;
      params.push(venue_id);
    }
    
    if (date) {
      query += ` AND b.booking_date = ?`;
      params.push(date);
    }
    
    if (status) {
      query += ` AND b.booking_status = ?`;
      params.push(status);
    }
    
    if (guest_id) {
      query += ` AND b.guest_id = ?`;
      params.push(guest_id);
    }
    
    query += ` 
      GROUP BY b.id
      ORDER BY b.booking_date DESC, b.start_time DESC
      LIMIT ? OFFSET ?
    `;
    params.push(limit, offset);
    
    const [bookings] = await connection.execute(query, params);
    
    // Get total count
    // Using a simpler approach to avoid regex flag issues
    const fromIndex = query.toUpperCase().indexOf('FROM');
    const groupByIndex = query.toUpperCase().lastIndexOf('GROUP BY');
    
    let countQueryBase = query.substring(fromIndex, groupByIndex !== -1 ? groupByIndex : undefined);
    const countQuery = `SELECT COUNT(DISTINCT b.id) as total ${countQueryBase}`;
    
    const [countResult] = await connection.execute(countQuery, params.slice(0, -2));
    const total = (countResult as any)[0].total;
    
    return NextResponse.json({
      success: true,
      bookings: bookings,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      }
    });
    
  } catch (error: any) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * POST /api/bookings
 * Create a new booking
 */
export async function POST(request: NextRequest) {
  let connection;
  
  try {
    const body = await request.json();
    const {
      venue_id,
      guest_id,
      booking_type,
      booking_date,
      start_time,
      end_time,
      guest_count,
      guest_name,
      guest_email,
      guest_phone,
      items, // array of { product_id, quantity, unit_price }
      resource_id,
      special_requests,
      created_by
    } = body;
    
    // Validation
    if (!venue_id || !booking_date || !start_time) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    await connection.beginTransaction();
    
    try {
      // Generate booking number
      const bookingNumber = `BK${Date.now().toString().slice(-8)}`;
      const bookingId = `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Calculate totals
      let subtotal = 0;
      if (items && items.length > 0) {
        subtotal = items.reduce((sum: number, item: any) => 
          sum + (item.quantity * item.unit_price), 0
        );
      }
      
      const tax_amount = subtotal * 0.0825; // 8.25% tax
      const total_amount = subtotal + tax_amount;
      
      // Insert booking
      await connection.execute(
        `INSERT INTO bookings (
          id, venue_id, guest_id, booking_number, booking_type, booking_status,
          booking_date, start_time, end_time, guest_count,
          guest_name, guest_email, guest_phone,
          special_requests, subtotal, tax_amount, total_amount,
          created_by
        ) VALUES (?, ?, ?, ?, ?, 'confirmed', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          bookingId, venue_id, guest_id, bookingNumber, booking_type,
          booking_date, start_time, end_time, guest_count,
          guest_name, guest_email, guest_phone,
          special_requests, subtotal, tax_amount, total_amount,
          created_by
        ]
      );
      
      // Insert booking items
      if (items && items.length > 0) {
        for (const item of items) {
          const itemId = `item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          const total_price = item.quantity * item.unit_price;
          
          await connection.execute(
            `INSERT INTO booking_items (
              id, booking_id, product_id, product_name, quantity, unit_price, total_price, modifiers
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              itemId, bookingId, item.product_id, item.product_name,
              item.quantity, item.unit_price, total_price,
              JSON.stringify(item.modifiers || {})
            ]
          );
        }
      }
      
      // Allocate resource if provided
      if (resource_id) {
        const allocationId = `alloc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const start_timestamp = `${booking_date} ${start_time}`;
        const end_timestamp = `${booking_date} ${end_time || start_time}`;
        
        await connection.execute(
          `INSERT INTO resource_allocations (
            id, booking_id, resource_id, start_time, end_time, status
          ) VALUES (?, ?, ?, ?, ?, 'reserved')`,
          [allocationId, bookingId, resource_id, start_timestamp, end_timestamp]
        );
      }
      
      // Update guest stats if guest_id provided
      if (guest_id) {
        await connection.execute(
          'CALL update_guest_lifetime_stats(?)',
          [guest_id]
        );
      }
      
      await connection.commit();
      
      // Fetch the created booking with details
      const [created] = await connection.execute(
        `SELECT 
          b.*,
          g.first_name,
          g.last_name,
          g.email,
          v.name as venue_name
        FROM bookings b
        LEFT JOIN guests g ON b.guest_id = g.id
        LEFT JOIN venues v ON b.venue_id = v.id
        WHERE b.id = ?`,
        [bookingId]
      );
      
      return NextResponse.json({
        success: true,
        message: 'Booking created successfully',
        booking: (created as any)[0]
      }, { status: 201 });
      
    } catch (error) {
      await connection.rollback();
      throw error;
    }
    
  } catch (error: any) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * PATCH /api/bookings
 * Update booking status
 */
export async function PATCH(request: NextRequest) {
  let connection;
  
  try {
    const body = await request.json();
    const { id, status, cancellation_reason } = body;
    
    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: 'Booking ID and status are required' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    
    const updates: any = { booking_status: status };
    
    if (status === 'cancelled') {
      updates.cancelled_at = new Date().toISOString();
      updates.cancellation_reason = cancellation_reason;
      
      // Release resource allocations
      await connection.execute(
        'UPDATE resource_allocations SET status = "cancelled" WHERE booking_id = ?',
        [id]
      );
    }
    
    if (status === 'confirmed') {
      updates.confirmed_at = new Date().toISOString();
    }
    
    if (status === 'completed') {
      updates.completed_at = new Date().toISOString();
      
      // Update guest stats
      const [booking] = await connection.execute(
        'SELECT guest_id FROM bookings WHERE id = ?',
        [id]
      );
      
      if ((booking as any[])[0]?.guest_id) {
        await connection.execute(
          'CALL update_guest_lifetime_stats(?)',
          [(booking as any[])[0].guest_id]
        );
      }
    }
    
    const updateFields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const updateValues = Object.values(updates);
    
    await connection.execute(
      `UPDATE bookings SET ${updateFields}, updated_at = NOW() WHERE id = ?`,
      [...updateValues, id]
    );
    
    const [updated] = await connection.execute(
      'SELECT * FROM bookings WHERE id = ?',
      [id]
    );
    
    return NextResponse.json({
      success: true,
      message: 'Booking updated successfully',
      booking: (updated as any)[0]
    });
    
  } catch (error: any) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}
