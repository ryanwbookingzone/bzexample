import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: process.env.MARIADB_HOST || 'localhost',
  port: parseInt(process.env.MARIADB_PORT || '3306'),
  user: process.env.MARIADB_USER || 'root',
  password: process.env.MARIADB_PASSWORD || '',
  database: process.env.MARIADB_DATABASE || 'bookingzone',
};

export async function GET(request: NextRequest) {
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute(
      `
      SELECT 
        id,
        name,
        base_price as price,
        item_type as category,
        image_url as image,
        description,
        is_active
      FROM inventory_items
      WHERE item_type = 'game_card'
      AND is_active = 1
      ORDER BY base_price
      `
    );
    // If no data, return sample game cards
    if (!rows || (rows as any[]).length === 0) {
      const sampleCards = [
        { id: 'gc_25', name: '$25 Game Card', price: 25, description: 'Perfect starter card', is_active: 1, image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800' },
        { id: 'gc_50', name: '$50 Game Card', price: 50, description: 'Best value!', is_active: 1, image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800' },
        { id: 'gc_unlimited', name: 'Unlimited Play Pass', price: 35, description: 'Play all day!', is_active: 1, image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800' }
      ];
      return NextResponse.json({ success: true, gameCards: sampleCards, source: 'fallback' });
    }
    
    return NextResponse.json({ success: true, gameCards: rows, source: 'mariadb' });
  } catch (error: any) {
    console.error('Error fetching game cards from MariaDB:', error);
    return NextResponse.json({ success: false, message: 'Error fetching game cards', error: error.message }, { status: 500 });
  } finally {
    if (connection) connection.end();
  }
}


