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
 * GET /api/guests
 * Fetch guests with filters and search
 */
export async function GET(request: NextRequest) {
  let connection;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search') || '';
    const tier = searchParams.get('tier') || '';
    const lastVisit = searchParams.get('lastVisit') || ''; // e.g., '30', '60', '90' days
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');
    
    connection = await mysql.createConnection(dbConfig);
    
    let query = `
      SELECT 
        g.*,
        COUNT(DISTINCT b.id) as booking_count,
        MAX(b.booking_date) as last_booking_date
      FROM guests g
      LEFT JOIN bookings b ON g.id = b.guest_id AND b.booking_status = 'completed'
      WHERE 1=1
    `;
    
    const params: any[] = [];
    
    // Search filter
    if (search) {
      query += ` AND (
        g.first_name LIKE ? OR 
        g.last_name LIKE ? OR 
        g.email LIKE ? OR 
        g.phone LIKE ?
      )`;
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }
    
    // Loyalty tier filter
    if (tier) {
      query += ` AND g.loyalty_tier = ?`;
      params.push(tier);
    }
    
    query += ` GROUP BY g.id`;
    
    // Last visit filter
    if (lastVisit) {
      query += ` HAVING DATEDIFF(CURDATE(), last_booking_date) > ?`;
      params.push(parseInt(lastVisit));
    }
    
    query += ` ORDER BY g.total_lifetime_spend DESC LIMIT ? OFFSET ?`;
    params.push(limit, offset);
    
    const [guests] = await connection.execute(query, params);
    
    // Get total count
    let countQuery = `SELECT COUNT(DISTINCT g.id) as total FROM guests g`;
    if (search || tier || lastVisit) {
      countQuery = `SELECT COUNT(*) as total FROM (${query.replace(/LIMIT.*$/, '')}) as filtered`;
    }
    
    const [countResult] = await connection.execute(countQuery, params.slice(0, -2));
    const total = (countResult as any)[0].total;
    
    return NextResponse.json({
      success: true,
      guests: guests,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      }
    });
    
  } catch (error: any) {
    console.error('Error fetching guests:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * POST /api/guests
 * Create or update a guest
 */
export async function POST(request: NextRequest) {
  let connection;
  
  try {
    const body = await request.json();
    const {
      id,
      email,
      phone,
      first_name,
      last_name,
      birthday,
      anniversary,
      preferences,
      tags,
      marketing_opt_in,
      sms_opt_in,
      notes
    } = body;
    
    // Validation
    if (!email && !phone) {
      return NextResponse.json(
        { success: false, error: 'Email or phone is required' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    
    if (id) {
      // Update existing guest
      await connection.execute(
        `UPDATE guests SET
          email = ?,
          phone = ?,
          first_name = ?,
          last_name = ?,
          birthday = ?,
          anniversary = ?,
          preferences = ?,
          tags = ?,
          marketing_opt_in = ?,
          sms_opt_in = ?,
          notes = ?,
          updated_at = NOW()
        WHERE id = ?`,
        [
          email, phone, first_name, last_name, birthday, anniversary,
          JSON.stringify(preferences || {}),
          JSON.stringify(tags || []),
          marketing_opt_in, sms_opt_in, notes, id
        ]
      );
      
      const [updated] = await connection.execute(
        'SELECT * FROM guests WHERE id = ?',
        [id]
      );
      
      return NextResponse.json({
        success: true,
        message: 'Guest updated successfully',
        guest: (updated as any)[0]
      });
      
    } else {
      // Create new guest
      const guestId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      await connection.execute(
        `INSERT INTO guests (
          id, email, phone, first_name, last_name, birthday, anniversary,
          preferences, tags, marketing_opt_in, sms_opt_in, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          guestId, email, phone, first_name, last_name, birthday, anniversary,
          JSON.stringify(preferences || {}),
          JSON.stringify(tags || []),
          marketing_opt_in, sms_opt_in, notes
        ]
      );
      
      const [created] = await connection.execute(
        'SELECT * FROM guests WHERE id = ?',
        [guestId]
      );
      
      return NextResponse.json({
        success: true,
        message: 'Guest created successfully',
        guest: (created as any)[0]
      }, { status: 201 });
    }
    
  } catch (error: any) {
    console.error('Error saving guest:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * DELETE /api/guests?id=xxx
 * Delete a guest (soft delete by marking inactive)
 */
export async function DELETE(request: NextRequest) {
  let connection;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Guest ID is required' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    
    // Check if guest has bookings
    const [bookings] = await connection.execute(
      'SELECT COUNT(*) as count FROM bookings WHERE guest_id = ? AND booking_status != "cancelled"',
      [id]
    );
    
    if ((bookings as any)[0].count > 0) {
      return NextResponse.json({
        success: false,
        error: 'Cannot delete guest with active bookings'
      }, { status: 400 });
    }
    
    // Delete guest
    await connection.execute('DELETE FROM guests WHERE id = ?', [id]);
    
    return NextResponse.json({
      success: true,
      message: 'Guest deleted successfully'
    });
    
  } catch (error: any) {
    console.error('Error deleting guest:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}




