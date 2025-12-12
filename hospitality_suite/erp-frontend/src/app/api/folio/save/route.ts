import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

// Database connection configuration
const dbConfig = {
  host: process.env.MARIADB_HOST || 'localhost',
  port: parseInt(process.env.MARIADB_PORT || '3306'),
  user: process.env.MARIADB_USER || 'root',
  password: process.env.MARIADB_PASSWORD || '',
  database: process.env.MARIADB_DATABASE || 'hospitality',
};

// Helper function to generate UUID
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export async function POST(request: NextRequest) {
  let connection;
  
  try {
    // Parse request body
    const folio = await request.json();
    
    // Validate required fields
    if (!folio.folioNumber || !folio.guestName || !folio.checkIn || !folio.checkOut) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Connect to MariaDB
    connection = await mysql.createConnection(dbConfig);

    // Start transaction
    await connection.beginTransaction();

    try {
      const folioId = generateUUID();

      // 1. Insert master folio record
      await connection.execute(
        `INSERT INTO guest_folios (
          id, folio_number, guest_name, guest_email, guest_phone,
          guest_count, check_in_date, check_out_date, status,
          subtotal, tax_amount, total_amount, balance_due,
          created_by
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          folioId,
          folio.folioNumber,
          folio.guestName,
          folio.guestEmail || null,
          folio.guestPhone || null,
          folio.guestCount || 1,
          folio.checkIn,
          folio.checkOut,
          'confirmed',
          folio.subtotal,
          folio.tax,
          folio.total,
          folio.balance,
          'system'
        ]
      );

      // 2. Insert line items
      if (folio.lineItems && folio.lineItems.length > 0) {
        for (let i = 0; i < folio.lineItems.length; i++) {
          const item = folio.lineItems[i];
          const lineItemId = generateUUID();

          await connection.execute(
            `INSERT INTO folio_line_items (
              id, folio_id, line_number, category, description,
              item_date, item_time, quantity, unit_price, total_amount, details
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              lineItemId,
              folioId,
              i + 1,
              item.category,
              item.description,
              item.date,
              item.time || null,
              item.quantity,
              item.unitPrice,
              item.total,
              item.details ? JSON.stringify(item.details) : null
            ]
          );

          // 3. Insert category-specific details
          switch (item.category) {
            case 'cinema':
              if (item.details?.movie && item.details?.showtime) {
                await connection.execute(
                  `INSERT INTO folio_cinema_bookings (
                    id, folio_id, line_item_id, movie_title, showtime,
                    show_date, ticket_type, ticket_price, number_of_tickets
                  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                  [
                    generateUUID(),
                    folioId,
                    lineItemId,
                    item.details.movie,
                    item.details.showtime,
                    item.date,
                    'standard',
                    item.unitPrice,
                    item.quantity
                  ]
                );
              }
              break;

            case 'hotel':
              if (item.details?.roomType && item.details?.nights) {
                await connection.execute(
                  `INSERT INTO folio_hotel_reservations (
                    id, folio_id, line_item_id, room_type,
                    check_in_date, check_out_date, number_of_nights,
                    rate_per_night, total_room_charge, number_of_guests
                  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                  [
                    generateUUID(),
                    folioId,
                    lineItemId,
                    item.details.roomType,
                    item.date,
                    folio.checkOut,
                    item.details.nights,
                    item.unitPrice,
                    item.total,
                    folio.guestCount || 2
                  ]
                );
              }
              break;

            case 'restaurant':
              if (item.details?.time && item.details?.guests) {
                await connection.execute(
                  `INSERT INTO folio_restaurant_reservations (
                    id, folio_id, line_item_id, reservation_date,
                    reservation_time, party_size, status
                  ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
                  [
                    generateUUID(),
                    folioId,
                    lineItemId,
                    item.date,
                    item.details.time,
                    item.details.guests,
                    'confirmed'
                  ]
                );
              }
              break;

            case 'gamecard':
              if (item.details?.bonus !== undefined) {
                const cardNumber = `GC${Date.now()}${Math.floor(Math.random() * 1000)}`;
                await connection.execute(
                  `INSERT INTO folio_game_cards (
                    id, folio_id, line_item_id, card_number, card_type,
                    purchase_amount, bonus_amount, total_value, current_balance, status
                  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                  [
                    generateUUID(),
                    folioId,
                    lineItemId,
                    cardNumber,
                    item.description.split(' -')[0], // Extract card type name
                    item.unitPrice,
                    item.details.bonus || 0,
                    item.details.totalValue || item.unitPrice,
                    item.details.totalValue || item.unitPrice,
                    'active'
                  ]
                );
              }
              break;
          }
        }
      }

      // 4. Insert payments if any
      if (folio.payments && folio.payments.length > 0) {
        for (let i = 0; i < folio.payments.length; i++) {
          const payment = folio.payments[i];
          await connection.execute(
            `INSERT INTO folio_payments (
              id, folio_id, payment_number, payment_method,
              payment_amount, paid_by, processed_by
            ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
              generateUUID(),
              folioId,
              i + 1,
              payment.method,
              payment.amount,
              payment.paidBy || 'Guest',
              'system'
            ]
          );
        }
      }

      // 5. Add audit log entry
      await connection.execute(
        `INSERT INTO folio_audit_log (
          folio_id, action, action_by, notes
        ) VALUES (?, ?, ?, ?)`,
        [
          folioId,
          'FOLIO_CREATED',
          'system',
          `Folio created with ${folio.lineItems?.length || 0} line items`
        ]
      );

      // Commit transaction
      await connection.commit();

      // Return success response
      return NextResponse.json({
        success: true,
        folioId,
        folioNumber: folio.folioNumber,
        message: 'Folio saved successfully to MariaDB'
      });

    } catch (error) {
      // Rollback on error
      await connection.rollback();
      throw error;
    }

  } catch (error: any) {
    console.error('Error saving folio:', error);
    return NextResponse.json(
      { 
        error: 'Failed to save folio',
        details: error.message 
      },
      { status: 500 }
    );
  } finally {
    // Close connection
    if (connection) {
      await connection.end();
    }
  }
}

// GET endpoint to retrieve folio
export async function GET(request: NextRequest) {
  let connection;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    const folioNumber = searchParams.get('folioNumber');
    const folioId = searchParams.get('folioId');

    if (!folioNumber && !folioId) {
      return NextResponse.json(
        { error: 'Missing folioNumber or folioId parameter' },
        { status: 400 }
      );
    }

    connection = await mysql.createConnection(dbConfig);

    // Get folio master record
    const [folioRows] = await connection.execute(
      `SELECT * FROM v_folio_complete 
       WHERE ${folioNumber ? 'folio_number = ?' : 'folio_id = ?'}`,
      [folioNumber || folioId]
    );

    if (!folioRows || (folioRows as any[]).length === 0) {
      return NextResponse.json(
        { error: 'Folio not found' },
        { status: 404 }
      );
    }

    const folio = (folioRows as any[])[0];

    // Get line items
    const [lineItems] = await connection.execute(
      `SELECT * FROM folio_line_items WHERE folio_id = ? ORDER BY line_number`,
      [folio.folio_id]
    );

    // Get payments
    const [payments] = await connection.execute(
      `SELECT * FROM folio_payments WHERE folio_id = ? ORDER BY payment_timestamp`,
      [folio.folio_id]
    );

    return NextResponse.json({
      folio,
      lineItems,
      payments
    });

  } catch (error: any) {
    console.error('Error retrieving folio:', error);
    return NextResponse.json(
      { 
        error: 'Failed to retrieve folio',
        details: error.message 
      },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

