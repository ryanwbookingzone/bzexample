import { NextRequest, NextResponse } from "next/server";

const FRAPPE_URL = process.env.NEXT_PUBLIC_FRAPPE_URL || "http://localhost:8000";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Submit to Frappe backend
    const response = await fetch(`${FRAPPE_URL}/api/method/hospitality_suite.hospitality_suite.doctype.digital_waiver.digital_waiver.submit_waiver`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `token ${process.env.FRAPPE_API_KEY}:${process.env.FRAPPE_API_SECRET}`,
      },
      body: JSON.stringify({ data }),
    });

    if (!response.ok) {
      throw new Error(`Frappe API error: ${response.statusText}`);
    }

    const result = await response.json();

    return NextResponse.json(result.message, { status: 200 });
  } catch (error) {
    console.error("Waiver submission error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit waiver" },
      { status: 500 }
    );
  }
}

