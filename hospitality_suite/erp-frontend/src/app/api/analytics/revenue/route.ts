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
 * GET /api/analytics/revenue
 * Revenue analytics and reports
 */
export async function GET(request: NextRequest) {
  let connection;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    const venue_id = searchParams.get('venue_id');
    const start_date = searchParams.get('start_date') || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const end_date = searchParams.get('end_date') || new Date().toISOString().split('T')[0];
    const group_by = searchParams.get('group_by') || 'day'; // day, week, month
    
    connection = await mysql.createConnection(dbConfig);
    
    // Overall Summary
    const [summary] = await connection.execute(
      `SELECT 
        COUNT(*) as total_bookings,
        SUM(guest_count) as total_guests,
        SUM(total_amount) as total_revenue,
        SUM(tax_amount) as total_tax,
        SUM(discount_amount) as total_discounts,
        AVG(total_amount) as avg_booking_value,
        MIN(total_amount) as min_booking_value,
        MAX(total_amount) as max_booking_value
      FROM bookings
      WHERE booking_date BETWEEN ? AND ?
      ${venue_id ? 'AND venue_id = ?' : ''}
      AND booking_status = 'completed'`,
      venue_id ? [start_date, end_date, venue_id] : [start_date, end_date]
    );
    
    // Revenue by Date
    let dateGrouping = 'DATE(booking_date)';
    let dateFormat = 'booking_date';
    
    if (group_by === 'week') {
      dateGrouping = 'YEARWEEK(booking_date)';
      dateFormat = 'DATE(DATE_SUB(booking_date, INTERVAL WEEKDAY(booking_date) DAY))';
    } else if (group_by === 'month') {
      dateGrouping = 'DATE_FORMAT(booking_date, "%Y-%m")';
      dateFormat = 'DATE_FORMAT(booking_date, "%Y-%m-01")';
    }
    
    const [revenueByDate] = await connection.execute(
      `SELECT 
        ${dateFormat} as date,
        COUNT(*) as booking_count,
        SUM(guest_count) as guest_count,
        SUM(total_amount) as revenue,
        AVG(total_amount) as avg_value
      FROM bookings
      WHERE booking_date BETWEEN ? AND ?
      ${venue_id ? 'AND venue_id = ?' : ''}
      AND booking_status = 'completed'
      GROUP BY ${dateGrouping}
      ORDER BY date`,
      venue_id ? [start_date, end_date, venue_id] : [start_date, end_date]
    );
    
    // Revenue by Category (via product types)
    const [revenueByCategory] = await connection.execute(
      `SELECT 
        p.product_type as category,
        COUNT(DISTINCT bi.booking_id) as booking_count,
        SUM(bi.quantity) as total_quantity,
        SUM(bi.total_price) as revenue
      FROM booking_items bi
      JOIN bookings b ON bi.booking_id = b.id
      LEFT JOIN products p ON bi.product_id = p.id
      WHERE b.booking_date BETWEEN ? AND ?
      ${venue_id ? 'AND b.venue_id = ?' : ''}
      AND b.booking_status = 'completed'
      GROUP BY p.product_type
      ORDER BY revenue DESC`,
      venue_id ? [start_date, end_date, venue_id] : [start_date, end_date]
    );
    
    // Revenue by Payment Method
    const [revenueByPayment] = await connection.execute(
      `SELECT 
        payment_method,
        COUNT(*) as transaction_count,
        SUM(amount) as total_amount
      FROM payments
      WHERE DATE(processed_at) BETWEEN ? AND ?
      ${venue_id ? 'AND booking_id IN (SELECT id FROM bookings WHERE venue_id = ?)' : ''}
      AND status = 'completed'
      GROUP BY payment_method
      ORDER BY total_amount DESC`,
      venue_id ? [start_date, end_date, venue_id] : [start_date, end_date]
    );
    
    // Revenue by Booking Type
    const [revenueByType] = await connection.execute(
      `SELECT 
        booking_type,
        COUNT(*) as booking_count,
        SUM(total_amount) as revenue,
        AVG(total_amount) as avg_value
      FROM bookings
      WHERE booking_date BETWEEN ? AND ?
      ${venue_id ? 'AND venue_id = ?' : ''}
      AND booking_status = 'completed'
      GROUP BY booking_type
      ORDER BY revenue DESC`,
      venue_id ? [start_date, end_date, venue_id] : [start_date, end_date]
    );
    
    // Top Revenue Days
    const [topDays] = await connection.execute(
      `SELECT 
        booking_date as date,
        DAYNAME(booking_date) as day_name,
        COUNT(*) as booking_count,
        SUM(total_amount) as revenue
      FROM bookings
      WHERE booking_date BETWEEN ? AND ?
      ${venue_id ? 'AND venue_id = ?' : ''}
      AND booking_status = 'completed'
      GROUP BY booking_date
      ORDER BY revenue DESC
      LIMIT 10`,
      venue_id ? [start_date, end_date, venue_id] : [start_date, end_date]
    );
    
    // Weekday vs Weekend
    const [dayTypeRevenue] = await connection.execute(
      `SELECT 
        CASE 
          WHEN DAYOFWEEK(booking_date) IN (1, 7) THEN 'Weekend'
          ELSE 'Weekday'
        END as day_type,
        COUNT(*) as booking_count,
        SUM(total_amount) as revenue,
        AVG(total_amount) as avg_value
      FROM bookings
      WHERE booking_date BETWEEN ? AND ?
      ${venue_id ? 'AND venue_id = ?' : ''}
      AND booking_status = 'completed'
      GROUP BY day_type`,
      venue_id ? [start_date, end_date, venue_id] : [start_date, end_date]
    );
    
    // Top Products by Revenue
    const [topProducts] = await connection.execute(
      `SELECT 
        bi.product_name,
        COUNT(*) as order_count,
        SUM(bi.quantity) as total_quantity,
        SUM(bi.total_price) as revenue,
        AVG(bi.unit_price) as avg_price
      FROM booking_items bi
      JOIN bookings b ON bi.booking_id = b.id
      WHERE b.booking_date BETWEEN ? AND ?
      ${venue_id ? 'AND b.venue_id = ?' : ''}
      AND b.booking_status = 'completed'
      GROUP BY bi.product_name
      ORDER BY revenue DESC
      LIMIT 20`,
      venue_id ? [start_date, end_date, venue_id] : [start_date, end_date]
    );
    
    return NextResponse.json({
      success: true,
      period: {
        start_date,
        end_date,
        group_by
      },
      summary: (summary as any[])[0],
      revenue_by_date: revenueByDate,
      revenue_by_category: revenueByCategory,
      revenue_by_payment: revenueByPayment,
      revenue_by_type: revenueByType,
      top_days: topDays,
      weekday_vs_weekend: dayTypeRevenue,
      top_products: topProducts
    });
    
  } catch (error: any) {
    console.error('Error fetching revenue analytics:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}




