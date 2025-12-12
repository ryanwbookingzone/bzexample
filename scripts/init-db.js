
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const dbConfig = {
  host: process.env.MARIADB_HOST || 'localhost',
  port: parseInt(process.env.MARIADB_PORT || '3306'),
  user: process.env.MARIADB_USER || 'root',
  password: process.env.MARIADB_PASSWORD || '',
  multipleStatements: true // Important for running schema scripts
};

async function initDb() {
  let connection;
  try {
    console.log('Connecting to database server...');
    connection = await mysql.createConnection(dbConfig);
    
    console.log('Ensuring database exists...');
    await connection.query('CREATE DATABASE IF NOT EXISTS bookingzone');
    await connection.query('USE bookingzone');
    
    console.log('Reading schema file...');
    const schemaPath = path.join(__dirname, '../hospitality_suite/DATABASE_SCHEMA_COMPLETE.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('Executing schema...');
    await connection.query(schemaSql);
    
    console.log('Schema applied successfully!');
    
    // Seed some dummy bookings if none exist
    console.log('Checking for bookings...');
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM bookings');
    if (rows[0].count === 0) {
        console.log('Seeding dummy bookings...');
        
        // First ensure we have a guest
        const guestId = 'guest_001';
        await connection.query(`
            INSERT IGNORE INTO guests (id, email, first_name, last_name, phone, loyalty_tier)
            VALUES (?, 'john.doe@example.com', 'John', 'Doe', '555-0123', 'gold')
        `, [guestId]);

        // Ensure we have a venue
        const venueId = 'venue_001'; // Matches the one in schema seed data

        // Insert dummy bookings
        const bookings = [
            {
                id: 'bk_001',
                booking_number: 'BK100001',
                status: 'confirmed',
                date: new Date().toISOString().split('T')[0], // Today
                start_time: '18:00:00',
                guest_name: 'John Doe'
            },
            {
                id: 'bk_002',
                booking_number: 'BK100002',
                status: 'pending',
                date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
                start_time: '19:00:00',
                guest_name: 'Jane Smith'
            }
        ];

        for (const b of bookings) {
            await connection.query(`
                INSERT IGNORE INTO bookings (
                    id, venue_id, guest_id, booking_number, booking_status, 
                    booking_date, start_time, guest_name, subtotal, total_amount, booking_type
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 100.00, 108.25, 'online')
            `, [b.id, venueId, guestId, b.booking_number, b.status, b.date, b.start_time, b.guest_name]);
        }
        console.log('Dummy bookings seeded.');
    }
    
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

initDb();

