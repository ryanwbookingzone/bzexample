import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

// Database connection configuration
const dbConfig = {
  host: process.env.MARIADB_HOST || 'localhost',
  port: parseInt(process.env.MARIADB_PORT || '3306'),
  user: process.env.MARIADB_USER || 'root',
  password: process.env.MARIADB_PASSWORD || '',
  database: 'bookingzone', // Five Star Parks data is in this database
};

export async function GET(request: NextRequest) {
  let connection;
  
  try {
    // Connect to MariaDB
    connection = await mysql.createConnection(dbConfig);
    
    // Query party packages from inventory_items table
    const [packages] = await connection.execute(`
      SELECT 
        id,
        name,
        base_price as price,
        item_type as category,
        image_url as image,
        description,
        capacity as max_guests,
        duration,
        duration_unit,
        is_active
      FROM inventory_items
      WHERE item_type = 'party_package'
      AND is_active = 1
      ORDER BY name
    `);
    
    // If no data, return sample party packages
    if (!packages || (packages as any[]).length === 0) {
      const samplePackages = [
        { id: 'pkg_basic', name: 'Basic Birthday Party', price: 199, description: 'Perfect for small groups', duration: 2, is_active: 1, image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800' },
        { id: 'pkg_deluxe', name: 'Deluxe Party Package', price: 349, description: 'Ultimate party experience!', duration: 3, is_active: 1, image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800' }
      ];
      return NextResponse.json({
        success: true,
        packages: samplePackages,
        source: 'fallback'
      });
    }
    
    return NextResponse.json({
      success: true,
      packages,
      source: 'mariadb'
    });
    
  } catch (error: any) {
    console.error('Error fetching party packages from MariaDB:', error);
    
    // Return error but indicate fallback needed
    return NextResponse.json({
      success: false,
      error: error.message,
      packages: [],
      source: 'error',
      message: 'MariaDB connection failed. Using fallback data.'
    }, { status: 500 });
    
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

