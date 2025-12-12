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
 * POST /api/payments
 * Process a payment
 */
export async function POST(request: NextRequest) {
  let connection;
  
  try {
    const body = await request.json();
    const {
      booking_id,
      guest_id,
      payment_method,
      amount,
      payment_provider = 'stripe',
      stripe_token,
      metadata
    } = body;
    
    if (!booking_id || !amount || !payment_method) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    await connection.beginTransaction();
    
    try {
      // Get booking details
      const [bookings] = await connection.execute(
        'SELECT * FROM bookings WHERE id = ?',
        [booking_id]
      );
      
      if ((bookings as any[]).length === 0) {
        throw new Error('Booking not found');
      }
      
      const booking = (bookings as any[])[0];
      
      // Process payment based on method
      let transaction_id = null;
      let payment_status = 'completed';
      
      if (payment_method === 'credit_card' || payment_method === 'debit_card') {
        // In production, integrate with Stripe
        if (payment_provider === 'stripe' && stripe_token) {
          // TODO: Integrate Stripe API
          // const charge = await stripe.charges.create({ ... });
          // transaction_id = charge.id;
          
          // For now, simulate success
          transaction_id = `sim_${Date.now()}`;
          payment_status = 'completed';
        } else {
          // Manual card processing
          transaction_id = `manual_${Date.now()}`;
          payment_status = 'completed';
        }
      } else if (payment_method === 'cash') {
        transaction_id = `cash_${Date.now()}`;
        payment_status = 'completed';
      } else if (payment_method === 'comp') {
        transaction_id = `comp_${Date.now()}`;
        payment_status = 'completed';
      }
      
      // Create payment record
      const paymentId = `payment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      await connection.execute(
        `INSERT INTO payments (
          id, booking_id, guest_id, payment_method, payment_provider,
          transaction_id, amount, currency, status, metadata, processed_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 'USD', ?, ?, NOW())`,
        [
          paymentId,
          booking_id,
          guest_id || booking.guest_id,
          payment_method,
          payment_provider,
          transaction_id,
          amount,
          payment_status,
          JSON.stringify(metadata || {})
        ]
      );
      
      // Update booking payment status
      const total_paid = await getTotalPaid(connection, booking_id);
      let booking_payment_status = 'unpaid';
      
      if (total_paid >= booking.total_amount) {
        booking_payment_status = 'paid';
      } else if (total_paid > 0) {
        booking_payment_status = 'partial';
      }
      
      await connection.execute(
        'UPDATE bookings SET payment_status = ?, updated_at = NOW() WHERE id = ?',
        [booking_payment_status, booking_id]
      );
      
      // Update guest stats
      if (guest_id || booking.guest_id) {
        await connection.execute(
          'CALL update_guest_lifetime_stats(?)',
          [guest_id || booking.guest_id]
        );
      }
      
      await connection.commit();
      
      // Fetch created payment
      const [created] = await connection.execute(
        'SELECT * FROM payments WHERE id = ?',
        [paymentId]
      );
      
      return NextResponse.json({
        success: true,
        message: 'Payment processed successfully',
        payment: (created as any)[0],
        booking_payment_status
      }, { status: 201 });
      
    } catch (error) {
      await connection.rollback();
      throw error;
    }
    
  } catch (error: any) {
    console.error('Error processing payment:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * GET /api/payments
 * List payments
 */
export async function GET(request: NextRequest) {
  let connection;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    const booking_id = searchParams.get('booking_id');
    const guest_id = searchParams.get('guest_id');
    const status = searchParams.get('status');
    
    connection = await mysql.createConnection(dbConfig);
    
    let query = `
      SELECT 
        p.*,
        b.booking_number,
        b.booking_date,
        g.first_name,
        g.last_name,
        g.email
      FROM payments p
      LEFT JOIN bookings b ON p.booking_id = b.id
      LEFT JOIN guests g ON p.guest_id = g.id
      WHERE 1=1
    `;
    
    const params: any[] = [];
    
    if (booking_id) {
      query += ` AND p.booking_id = ?`;
      params.push(booking_id);
    }
    
    if (guest_id) {
      query += ` AND p.guest_id = ?`;
      params.push(guest_id);
    }
    
    if (status) {
      query += ` AND p.status = ?`;
      params.push(status);
    }
    
    query += ` ORDER BY p.processed_at DESC`;
    
    const [payments] = await connection.execute(query, params);
    
    return NextResponse.json({
      success: true,
      payments: payments
    });
    
  } catch (error: any) {
    console.error('Error fetching payments:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * POST /api/payments/refund
 * Refund a payment
 */
export async function PATCH(request: NextRequest) {
  let connection;
  
  try {
    const body = await request.json();
    const { payment_id, refund_amount, reason } = body;
    
    if (!payment_id || !refund_amount) {
      return NextResponse.json(
        { success: false, error: 'Payment ID and refund amount are required' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    await connection.beginTransaction();
    
    try {
      // Get payment details
      const [payments] = await connection.execute(
        'SELECT * FROM payments WHERE id = ?',
        [payment_id]
      );
      
      if ((payments as any[]).length === 0) {
        throw new Error('Payment not found');
      }
      
      const payment = (payments as any[])[0];
      
      if (payment.status === 'refunded') {
        throw new Error('Payment already refunded');
      }
      
      if (refund_amount > payment.amount) {
        throw new Error('Refund amount exceeds payment amount');
      }
      
      // Process refund with payment provider
      // TODO: Integrate with Stripe refund API
      
      // Update payment record
      await connection.execute(
        `UPDATE payments SET
          status = 'refunded',
          refund_amount = ?,
          refunded_at = NOW(),
          failure_reason = ?
        WHERE id = ?`,
        [refund_amount, reason, payment_id]
      );
      
      // Update booking payment status
      const total_paid = await getTotalPaid(connection, payment.booking_id);
      const [bookings] = await connection.execute(
        'SELECT total_amount FROM bookings WHERE id = ?',
        [payment.booking_id]
      );
      const booking = (bookings as any[])[0];
      
      let booking_payment_status = 'unpaid';
      if (total_paid >= booking.total_amount) {
        booking_payment_status = 'paid';
      } else if (total_paid > 0) {
        booking_payment_status = 'partial';
      } else if (total_paid < 0) {
        booking_payment_status = 'refunded';
      }
      
      await connection.execute(
        'UPDATE bookings SET payment_status = ? WHERE id = ?',
        [booking_payment_status, payment.booking_id]
      );
      
      await connection.commit();
      
      return NextResponse.json({
        success: true,
        message: 'Payment refunded successfully'
      });
      
    } catch (error) {
      await connection.rollback();
      throw error;
    }
    
  } catch (error: any) {
    console.error('Error refunding payment:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * Helper: Calculate total paid for a booking
 */
async function getTotalPaid(connection: any, booking_id: string): Promise<number> {
  const [result] = await connection.execute(
    `SELECT 
      COALESCE(SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END), 0) -
      COALESCE(SUM(CASE WHEN status = 'refunded' THEN refund_amount ELSE 0 END), 0) as total_paid
    FROM payments
    WHERE booking_id = ?`,
    [booking_id]
  );
  
  return (result as any[])[0].total_paid;
}




