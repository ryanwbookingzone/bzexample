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
 * POST /api/availability/check
 * Check availability for resources at a given date/time
 */
export async function POST(request: NextRequest) {
  let connection;
  
  try {
    const body = await request.json();
    const {
      venue_id,
      resource_type,
      date,
      start_time,
      end_time,
      required_capacity
    } = body;
    
    if (!venue_id || !date || !start_time) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    connection = await mysql.createConnection(dbConfig);
    
    const start_timestamp = `${date} ${start_time}`;
    const end_timestamp = end_time ? `${date} ${end_time}` : start_timestamp;
    
    // Find all resources of the requested type
    let resourceQuery = `
      SELECT 
        r.*,
        v.name as venue_name
      FROM resources r
      LEFT JOIN venues v ON r.venue_id = v.id
      WHERE r.venue_id = ?
      AND r.status = 'active'
    `;
    
    const resourceParams: any[] = [venue_id];
    
    if (resource_type) {
      resourceQuery += ` AND r.resource_type = ?`;
      resourceParams.push(resource_type);
    }
    
    if (required_capacity) {
      resourceQuery += ` AND r.capacity >= ?`;
      resourceParams.push(required_capacity);
    }
    
    const [resources] = await connection.execute(resourceQuery, resourceParams);
    
    // Check each resource for conflicts
    const availableResources = [];
    const unavailableResources = [];
    
    for (const resource of resources as any[]) {
      const [conflicts] = await connection.execute(
        `SELECT 
          ra.*,
          b.booking_number,
          b.guest_name
        FROM resource_allocations ra
        LEFT JOIN bookings b ON ra.booking_id = b.id
        WHERE ra.resource_id = ?
        AND ra.status IN ('reserved', 'in_use')
        AND (
          (ra.start_time <= ? AND ra.end_time > ?)
          OR (ra.start_time < ? AND ra.end_time >= ?)
          OR (ra.start_time >= ? AND ra.end_time <= ?)
        )`,
        [
          resource.id,
          start_timestamp, start_timestamp,
          end_timestamp, end_timestamp,
          start_timestamp, end_timestamp
        ]
      );
      
      if ((conflicts as any[]).length === 0) {
        availableResources.push({
          ...resource,
          available: true,
          conflicts: []
        });
      } else {
        unavailableResources.push({
          ...resource,
          available: false,
          conflicts: conflicts
        });
      }
    }
    
    // Get suggested alternative times if no resources available
    let suggestions = [];
    if (availableResources.length === 0 && resource_type) {
      suggestions = await getSuggestedTimes(
        connection,
        venue_id,
        resource_type,
        date,
        start_time,
        end_time
      );
    }
    
    return NextResponse.json({
      success: true,
      available: availableResources.length > 0,
      available_resources: availableResources,
      unavailable_resources: unavailableResources,
      suggested_times: suggestions,
      requested: {
        venue_id,
        resource_type,
        date,
        start_time,
        end_time
      }
    });
    
  } catch (error: any) {
    console.error('Error checking availability:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * Get suggested alternative times when requested time is unavailable
 */
async function getSuggestedTimes(
  connection: any,
  venue_id: string,
  resource_type: string,
  date: string,
  start_time: string,
  end_time: string
): Promise<any[]> {
  const suggestions = [];
  
  // Try times +/- 1 hour, +/- 2 hours
  const timeOffsets = [
    { offset: -120, label: '2 hours earlier' },
    { offset: -60, label: '1 hour earlier' },
    { offset: 60, label: '1 hour later' },
    { offset: 120, label: '2 hours later' }
  ];
  
  for (const { offset, label } of timeOffsets) {
    const [hours, minutes] = start_time.split(':').map(Number);
    const newMinutes = hours * 60 + minutes + offset;
    const newHours = Math.floor(newMinutes / 60);
    const newMins = newMinutes % 60;
    
    if (newHours < 8 || newHours > 22) continue; // Operating hours 8am-10pm
    
    const suggested_time = `${String(newHours).padStart(2, '0')}:${String(newMins).padStart(2, '0')}`;
    const suggested_start = `${date} ${suggested_time}`;
    
    // Calculate end time
    let suggested_end = suggested_start;
    if (end_time) {
      const duration = (parseInt(end_time.split(':')[0]) * 60 + parseInt(end_time.split(':')[1])) -
                      (hours * 60 + minutes);
      const endMinutes = newMinutes + duration;
      const endHours = Math.floor(endMinutes / 60);
      const endMins = endMinutes % 60;
      suggested_end = `${date} ${String(endHours).padStart(2, '0')}:${String(endMins).padStart(2, '0')}`;
    }
    
    // Check if this time is available
    const [available] = await connection.execute(
      `SELECT r.id
      FROM resources r
      WHERE r.venue_id = ?
      AND r.resource_type = ?
      AND r.status = 'active'
      AND NOT EXISTS (
        SELECT 1 FROM resource_allocations ra
        WHERE ra.resource_id = r.id
        AND ra.status IN ('reserved', 'in_use')
        AND (
          (ra.start_time <= ? AND ra.end_time > ?)
          OR (ra.start_time < ? AND ra.end_time >= ?)
          OR (ra.start_time >= ? AND ra.end_time <= ?)
        )
      )
      LIMIT 1`,
      [
        venue_id,
        resource_type,
        suggested_start, suggested_start,
        suggested_end, suggested_end,
        suggested_start, suggested_end
      ]
    );
    
    if ((available as any[]).length > 0) {
      suggestions.push({
        time: suggested_time,
        label: label,
        available: true
      });
    }
  }
  
  return suggestions;
}

/**
 * GET /api/availability/check
 * Quick availability check via query params
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  
  const body = {
    venue_id: searchParams.get('venue_id'),
    resource_type: searchParams.get('type'),
    date: searchParams.get('date'),
    start_time: searchParams.get('start_time'),
    end_time: searchParams.get('end_time'),
    required_capacity: searchParams.get('capacity') 
      ? parseInt(searchParams.get('capacity')!) 
      : undefined
  };
  
  // Reuse POST logic
  const mockRequest = {
    json: async () => body
  } as NextRequest;
  
  return POST(mockRequest);
}




