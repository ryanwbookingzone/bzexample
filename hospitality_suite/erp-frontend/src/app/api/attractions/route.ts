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
    
    const [attractions] = await connection.execute(`
      SELECT 
        id,
        name,
        COALESCE(weekday_price, base_price) as weekday_price,
        COALESCE(weekend_price, base_price * 1.15) as weekend_price,
        item_type,
        image_url as image,
        description,
        duration,
        duration_unit,
        is_active
      FROM inventory_items
      WHERE item_type = 'attraction'
      AND is_active = 1
      ORDER BY name
    `);
    
    // If no attractions found, return sample data
    if (!attractions || (attractions as any[]).length === 0) {
      const sampleAttractions = [
        {
          id: 'attr_gokart',
          name: 'Go-Kart Racing',
          weekday_price: 11.00,
          weekend_price: 13.00,
          item_type: 'attraction',
          image: 'https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?w=800',
          description: 'High-speed racing action!',
          duration: 8,
          duration_unit: 'minutes',
          is_active: 1
        },
        {
          id: 'attr_lasertag',
          name: 'Laser Tag Arena',
          weekday_price: 10.00,
          weekend_price: 12.00,
          item_type: 'attraction',
          image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=800',
          description: 'Epic laser battles!',
          duration: 15,
          duration_unit: 'minutes',
          is_active: 1
        },
        {
          id: 'attr_minigolf',
          name: 'Mini Golf - 18 Holes',
          weekday_price: 12.00,
          weekend_price: 14.00,
          item_type: 'attraction',
          image: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800',
          description: 'Family fun mini golf!',
          duration: 45,
          duration_unit: 'minutes',
          is_active: 1
        },
        {
          id: 'combo_ultimate',
          name: 'Ultimate Fun Pass',
          weekday_price: 45.00,
          weekend_price: 55.00,
          item_type: 'attraction',
          image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
          description: 'All attractions unlimited!',
          duration: 240,
          duration_unit: 'minutes',
          is_active: 1
        }
      ];
      
      return NextResponse.json({
        success: true,
        attractions: sampleAttractions,
        source: 'fallback'
      });
    }
    
    return NextResponse.json({
      success: true,
      attractions,
      source: 'mariadb'
    });
    
  } catch (error: any) {
    console.error('Error fetching attractions from MariaDB:', error);
    
    return NextResponse.json({
      success: false,
      error: error.message,
      attractions: [],
      source: 'error',
      message: 'MariaDB connection failed. Using fallback data.'
    }, { status: 500 });
    
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

