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
 * GET /api/guests/[id]
 * Fetch detailed guest profile with history
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  let connection;
  
  try {
    const { id } = params;
    
    connection = await mysql.createConnection(dbConfig);
    
    // Get guest details
    const [guests] = await connection.execute(
      'SELECT * FROM guests WHERE id = ?',
      [id]
    );
    
    if ((guests as any[]).length === 0) {
      return NextResponse.json(
        { success: false, error: 'Guest not found' },
        { status: 404 }
      );
    }
    
    const guest = (guests as any[])[0];
    
    // Get booking history
    const [bookings] = await connection.execute(
      `SELECT 
        b.*,
        v.name as venue_name,
        COUNT(bi.id) as item_count
      FROM bookings b
      LEFT JOIN venues v ON b.venue_id = v.id
      LEFT JOIN booking_items bi ON b.id = bi.booking_id
      WHERE b.guest_id = ?
      GROUP BY b.id
      ORDER BY b.booking_date DESC, b.start_time DESC
      LIMIT 50`,
      [id]
    );
    
    // Get guest notes
    const [notes] = await connection.execute(
      `SELECT 
        gn.*,
        v.name as venue_name,
        u.first_name as staff_first_name,
        u.last_name as staff_last_name
      FROM guest_notes gn
      LEFT JOIN venues v ON gn.venue_id = v.id
      LEFT JOIN users u ON gn.staff_id = u.id
      WHERE gn.guest_id = ?
      ORDER BY gn.created_at DESC`,
      [id]
    );
    
    // Get favorite activities (top 5)
    const [favorites] = await connection.execute(
      `SELECT 
        bi.product_name,
        COUNT(*) as order_count,
        SUM(bi.total_price) as total_spent
      FROM booking_items bi
      JOIN bookings b ON bi.booking_id = b.id
      WHERE b.guest_id = ? AND b.booking_status = 'completed'
      GROUP BY bi.product_name
      ORDER BY order_count DESC
      LIMIT 5`,
      [id]
    );
    
    // Calculate stats
    const stats = {
      lifetime_spend: guest.total_lifetime_spend || 0,
      total_visits: guest.total_visits || 0,
      average_spend: guest.total_visits > 0 
        ? (guest.total_lifetime_spend / guest.total_visits).toFixed(2) 
        : 0,
      last_visit: guest.last_visit_date,
      days_since_visit: guest.last_visit_date 
        ? Math.floor((Date.now() - new Date(guest.last_visit_date).getTime()) / (1000 * 60 * 60 * 24))
        : null
    };
    
    return NextResponse.json({
      success: true,
      guest: {
        ...guest,
        stats,
        bookings,
        notes,
        favorites
      }
    });
    
  } catch (error: any) {
    console.error('Error fetching guest profile:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}




