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
 * GET /api/analytics/dashboard
 * Real-time dashboard metrics
 */
export async function GET(request: NextRequest) {
  let connection;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    const venue_id = searchParams.get('venue_id');
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0];
    
    connection = await mysql.createConnection(dbConfig);
    
    // Today's Revenue
    const [revenueData] = await connection.execute(
      `SELECT 
        COUNT(*) as total_bookings,
        SUM(guest_count) as total_guests,
        SUM(total_amount) as total_revenue,
        SUM(CASE WHEN booking_status = 'confirmed' THEN total_amount ELSE 0 END) as confirmed_revenue,
        SUM(CASE WHEN booking_status = 'completed' THEN total_amount ELSE 0 END) as completed_revenue,
        SUM(CASE WHEN booking_status = 'cancelled' THEN total_amount ELSE 0 END) as cancelled_revenue,
        AVG(total_amount) as avg_booking_value,
        AVG(guest_count) as avg_party_size
      FROM bookings
      WHERE booking_date = ? ${venue_id ? 'AND venue_id = ?' : ''}`,
      venue_id ? [date, venue_id] : [date]
    );
    
    // Booking Status Breakdown
    const [statusData] = await connection.execute(
      `SELECT 
        booking_status,
        COUNT(*) as count,
        SUM(total_amount) as revenue
      FROM bookings
      WHERE booking_date = ? ${venue_id ? 'AND venue_id = ?' : ''}
      GROUP BY booking_status`,
      venue_id ? [date, venue_id] : [date]
    );
    
    // Payment Status
    const [paymentData] = await connection.execute(
      `SELECT 
        payment_status,
        COUNT(*) as count,
        SUM(total_amount) as amount
      FROM bookings
      WHERE booking_date = ? ${venue_id ? 'AND venue_id = ?' : ''}
      GROUP BY payment_status`,
      venue_id ? [date, venue_id] : [date]
    );
    
    // Top Products
    const [topProducts] = await connection.execute(
      `SELECT 
        bi.product_name,
        COUNT(*) as order_count,
        SUM(bi.quantity) as total_quantity,
        SUM(bi.total_price) as total_revenue
      FROM booking_items bi
      JOIN bookings b ON bi.booking_id = b.id
      WHERE b.booking_date = ? ${venue_id ? 'AND b.venue_id = ?' : ''}
      AND b.booking_status != 'cancelled'
      GROUP BY bi.product_name
      ORDER BY total_revenue DESC
      LIMIT 10`,
      venue_id ? [date, venue_id] : [date]
    );
    
    // Resource Utilization
    const [resourceUtil] = await connection.execute(
      `SELECT 
        r.resource_type,
        COUNT(DISTINCT r.id) as total_resources,
        COUNT(DISTINCT ra.resource_id) as resources_in_use,
        ROUND(COUNT(DISTINCT ra.resource_id) * 100.0 / COUNT(DISTINCT r.id), 2) as utilization_pct
      FROM resources r
      LEFT JOIN resource_allocations ra ON r.id = ra.resource_id 
        AND DATE(ra.start_time) = ?
        AND ra.status IN ('reserved', 'in_use')
      WHERE r.status = 'active' ${venue_id ? 'AND r.venue_id = ?' : ''}
      GROUP BY r.resource_type`,
      venue_id ? [date, venue_id] : [date]
    );
    
    // Upcoming Bookings (next 4 hours)
    const now = new Date();
    const fourHoursLater = new Date(now.getTime() + 4 * 60 * 60 * 1000);
    
    const [upcomingBookings] = await connection.execute(
      `SELECT 
        b.*,
        g.first_name,
        g.last_name,
        g.phone,
        v.name as venue_name,
        GROUP_CONCAT(DISTINCT bi.product_name SEPARATOR ', ') as products
      FROM bookings b
      LEFT JOIN guests g ON b.guest_id = g.id
      LEFT JOIN venues v ON b.venue_id = v.id
      LEFT JOIN booking_items bi ON b.id = bi.booking_id
      WHERE TIMESTAMP(b.booking_date, b.start_time) BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 4 HOUR)
      ${venue_id ? 'AND b.venue_id = ?' : ''}
      AND b.booking_status IN ('confirmed', 'pending')
      GROUP BY b.id
      ORDER BY b.start_time
      LIMIT 20`,
      venue_id ? [venue_id] : []
    );
    
    // Hourly Breakdown (for today)
    const [hourlyData] = await connection.execute(
      `SELECT 
        HOUR(start_time) as hour,
        COUNT(*) as booking_count,
        SUM(total_amount) as revenue,
        SUM(guest_count) as guest_count
      FROM bookings
      WHERE booking_date = ? ${venue_id ? 'AND venue_id = ?' : ''}
      AND booking_status != 'cancelled'
      GROUP BY HOUR(start_time)
      ORDER BY hour`,
      venue_id ? [date, venue_id] : [date]
    );
    
    // Compare to yesterday
    const yesterday = new Date(date);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    const [yesterdayData] = await connection.execute(
      `SELECT 
        COUNT(*) as total_bookings,
        SUM(total_amount) as total_revenue
      FROM bookings
      WHERE booking_date = ? ${venue_id ? 'AND venue_id = ?' : ''}`,
      venue_id ? [yesterdayStr, venue_id] : [yesterdayStr]
    );
    
    const todayMetrics = (revenueData as any[])[0];
    const yesterdayMetrics = (yesterdayData as any[])[0];
    
    const revenueChange = yesterdayMetrics.total_revenue > 0
      ? ((todayMetrics.total_revenue - yesterdayMetrics.total_revenue) / yesterdayMetrics.total_revenue * 100).toFixed(1)
      : 0;
      
    const bookingsChange = yesterdayMetrics.total_bookings > 0
      ? ((todayMetrics.total_bookings - yesterdayMetrics.total_bookings) / yesterdayMetrics.total_bookings * 100).toFixed(1)
      : 0;
    
    return NextResponse.json({
      success: true,
      date: date,
      venue_id: venue_id,
      metrics: {
        ...todayMetrics,
        revenue_change_pct: parseFloat(revenueChange as string),
        bookings_change_pct: parseFloat(bookingsChange as string)
      },
      breakdown: {
        by_status: statusData,
        by_payment: paymentData,
        by_hour: hourlyData
      },
      top_products: topProducts,
      resource_utilization: resourceUtil,
      upcoming_bookings: upcomingBookings
    });
    
  } catch (error: any) {
    console.error('Error fetching dashboard data:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}




