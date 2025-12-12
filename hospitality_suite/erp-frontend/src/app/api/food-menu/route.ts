import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

// Database connection configuration
const dbConfig = {
  host: process.env.MARIADB_HOST || 'localhost',
  port: parseInt(process.env.MARIADB_PORT || '3306'),
  user: process.env.MARIADB_USER || 'root',
  password: process.env.MARIADB_PASSWORD || '',
  database: 'bookingzone',
};

export async function GET(request: NextRequest) {
  let connection;
  
  try {
    connection = await mysql.createConnection(dbConfig);
    
    const [items] = await connection.execute(`
      SELECT 
        id,
        name,
        base_price as price,
        item_type,
        image_url as image,
        description,
        is_active
      FROM inventory_items
      WHERE item_type IN ('food', 'beverage')
      AND is_active = 1
      ORDER BY item_type, name
    `);
    
    // If no data, return sample food menu
    if (!items || (items as any[]).length === 0) {
      const sampleFood = [
        { id: 'food_burger', name: 'Classic Burger', price: 12.99, category: 'food', menu_category: 'Entrees', description: 'Juicy beef burger', is_active: 1, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800' },
        { id: 'food_pizza', name: 'Pepperoni Pizza', price: 14.99, category: 'food', menu_category: 'Pizza', description: '12-inch pizza', is_active: 1, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800' },
        { id: 'bev_soda', name: 'Soft Drink', price: 2.99, category: 'beverage', menu_category: 'Beverages', description: 'Your choice of soda', is_active: 1, image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=800' }
      ];
      return NextResponse.json({
        success: true,
        foodMenu: sampleFood,
        source: 'fallback'
      });
    }
    
    // Fix: Return as 'foodMenu' to match what the component expects
    return NextResponse.json({
      success: true,
      foodMenu: items,
      source: 'mariadb'
    });
    
  } catch (error: any) {
    console.error('Error fetching food menu from MariaDB:', error);
    
    return NextResponse.json({
      success: false,
      error: error.message,
      items: [],
      source: 'error',
      message: 'MariaDB connection failed. Using fallback data.'
    }, { status: 500 });
    
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

