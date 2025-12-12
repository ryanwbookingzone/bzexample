import { NextRequest, NextResponse } from "next/server";

// In-memory storage for 404 errors (in production, use a database)
const errors404: Array<{
  path: string;
  timestamp: string;
  count: number;
}> = [];

export async function POST(request: NextRequest) {
  try {
    const { path, timestamp } = await request.json();

    if (!path) {
      return NextResponse.json(
        { error: "Path is required" },
        { status: 400 }
      );
    }

    // Find existing error or create new one
    const existingError = errors404.find((e) => e.path === path);
    if (existingError) {
      existingError.count++;
      existingError.timestamp = timestamp;
    } else {
      errors404.push({ path, timestamp, count: 1 });
    }

    // Keep only last 1000 errors
    if (errors404.length > 1000) {
      errors404.shift();
    }

    console.log(`📊 404 Error logged: ${path} (Count: ${existingError?.count || 1})`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error logging 404:", error);
    return NextResponse.json(
      { error: "Failed to log 404" },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return all 404 errors for monitoring dashboard
  return NextResponse.json({
    errors: errors404,
    total: errors404.length,
  });
}

