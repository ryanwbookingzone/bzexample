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
 * GET /api/resources
 * List all resources with availability
 */
export async function GET(request: NextRequest) {
  let connection;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    const venue_id = searchParams.get('venue_id');
    const resource_type = searchParams.get('type');
    const status = searchParams.get('status');
    const date = searchParams.get('date'); // For availability check
    
    connection = await mysql.createConnection(dbConfig);
    
    let query = `
      SELECT 
        r.*,
        v.name as venue_name,
        COUNT(DISTINCT ra.id) as total_bookings,
        SUM(CASE WHEN ra.status = 'in_use' THEN 1 ELSE 0 END) as current_bookings
      FROM resources r
      LEFT JOIN venues v ON r.venue_id = v.id
      LEFT JOIN resource_allocations ra ON r.id = ra.resource_id
      WHERE 1=1
    `;
    
    const params: any[] = [];
    
    if (venue_id) {
      query += ` AND r.venue_id = ?`;
      params.push(venue_id);
    }
    
    if (resource_type) {
      query += ` AND r.resource_type = ?`;
      params.push(resource_type);
    }
    
    if (status) {
      query += ` AND r.status = ?`;
      params.push(status);
    }
    
    if (date) {
      query += ` AND (ra.start_time IS NULL OR DATE(ra.start_time) = ?)`;
      params.push(date);
    }
    
    query += ` GROUP BY r.id ORDER BY r.name`;
    
    const [resources] = await connection.execute(query, params);
    
    return NextResponse.json({
      success: true,
      resources: resources
    });
    
  } catch (error: any) {
    console.error('Error fetching resources:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * POST /api/resources
 * Create a new resource
 */
export async function POST(request: NextRequest) {
  let connection;
  
  try {
    const body = await request.json();
    const {
      venue_id,
      resource_type,
      name,
      code,
      capacity,
      floor_plan_position,
      metadata
    } = body;
    
    if (!venue_id || !resource_type || !name) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    
    const resourceId = `resource_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    await connection.execute(
      `INSERT INTO resources (
        id, venue_id, resource_type, name, code, capacity, 
        floor_plan_position, metadata, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'active')`,
      [
        resourceId,
        venue_id,
        resource_type,
        name,
        code,
        capacity || 1,
        JSON.stringify(floor_plan_position || {}),
        JSON.stringify(metadata || {})
      ]
    );
    
    const [created] = await connection.execute(
      'SELECT * FROM resources WHERE id = ?',
      [resourceId]
    );
    
    return NextResponse.json({
      success: true,
      message: 'Resource created successfully',
      resource: (created as any)[0]
    }, { status: 201 });
    
  } catch (error: any) {
    console.error('Error creating resource:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * PATCH /api/resources
 * Update resource status
 */
export async function PATCH(request: NextRequest) {
  let connection;
  
  try {
    const body = await request.json();
    const { id, status, name, capacity, metadata } = body;
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Resource ID is required' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    
    const updates: any = {};
    if (status) updates.status = status;
    if (name) updates.name = name;
    if (capacity) updates.capacity = capacity;
    if (metadata) updates.metadata = JSON.stringify(metadata);
    
    const updateFields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const updateValues = Object.values(updates);
    
    await connection.execute(
      `UPDATE resources SET ${updateFields}, updated_at = NOW() WHERE id = ?`,
      [...updateValues, id]
    );
    
    const [updated] = await connection.execute(
      'SELECT * FROM resources WHERE id = ?',
      [id]
    );
    
    return NextResponse.json({
      success: true,
      message: 'Resource updated successfully',
      resource: (updated as any)[0]
    });
    
  } catch (error: any) {
    console.error('Error updating resource:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * DELETE /api/resources
 * Delete a resource
 */
export async function DELETE(request: NextRequest) {
  let connection;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Resource ID is required' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    
    // Check for active bookings
    const [allocations] = await connection.execute(
      'SELECT COUNT(*) as count FROM resource_allocations WHERE resource_id = ? AND status = "reserved"',
      [id]
    );
    
    if ((allocations as any)[0].count > 0) {
      return NextResponse.json({
        success: false,
        error: 'Cannot delete resource with active bookings'
      }, { status: 400 });
    }
    
    await connection.execute('DELETE FROM resources WHERE id = ?', [id]);
    
    return NextResponse.json({
      success: true,
      message: 'Resource deleted successfully'
    });
    
  } catch (error: any) {
    console.error('Error deleting resource:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}




