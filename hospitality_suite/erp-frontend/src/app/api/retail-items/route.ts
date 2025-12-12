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
      WHERE item_type = 'merchandise'
      AND is_active = 1
      ORDER BY name
      `
    );
    // If no data, return sample retail items
    if (!rows || (rows as any[]).length === 0) {
      const sampleRetail = [
        { id: 'ret_tshirt', name: 'Logo T-Shirt', price: 19.99, description: 'Comfortable cotton tee', is_active: 1, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800' },
        { id: 'ret_giftcard', name: '$50 Gift Card', price: 50, description: 'Perfect gift!', is_active: 1, image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800' }
      ];
      return NextResponse.json({ success: true, retailItems: sampleRetail, source: 'fallback' });
    }
    
    return NextResponse.json({ success: true, retailItems: rows, source: 'mariadb' });
  } catch (error: any) {
    console.error('Error fetching retail items from MariaDB:', error);
    return NextResponse.json({ success: false, message: 'Error fetching retail items', error: error.message }, { status: 500 });
  } finally {
    if (connection) connection.end();
  }
}


