/**
 * Gift Cards API Route
 * GET /api/giftcards - List gift cards with optional filters
 * POST /api/giftcards - Create new gift card
 */

import { NextRequest, NextResponse } from 'next/server';
import frappeClient, { isFrappeAvailable } from '@/lib/frappe-client';

// Mock gift card data (fallback if Frappe is not available)
const mockGiftCards = [
  {
    id: 'gc-001',
    card_number: 'GC-2025-1001',
    recipient_name: 'Alice Williams',
    recipient_email: 'alice@example.com',
    sender_name: 'Bob Johnson',
    amount: 100.00,
    balance: 100.00,
    status: 'Active',
    issued_date: '2025-01-15',
    expiry_date: '2026-01-15',
    message: 'Happy Birthday! Enjoy your day!',
    delivery_method: 'Email',
  },
  {
    id: 'gc-002',
    card_number: 'GC-2025-1002',
    recipient_name: 'Charlie Brown',
    recipient_email: 'charlie@example.com',
    sender_name: 'David Smith',
    amount: 50.00,
    balance: 25.50,
    status: 'Active',
    issued_date: '2025-01-10',
    expiry_date: '2026-01-10',
    message: 'Enjoy some fun activities!',
    delivery_method: 'Email',
    last_used: '2025-01-16',
  },
  {
    id: 'gc-003',
    card_number: 'GC-2025-1003',
    recipient_name: 'Eve Martinez',
    recipient_email: 'eve@example.com',
    sender_name: 'Frank Wilson',
    amount: 200.00,
    balance: 0.00,
    status: 'Redeemed',
    issued_date: '2025-01-05',
    expiry_date: '2026-01-05',
    message: 'Congratulations on your graduation!',
    delivery_method: 'Physical',
    last_used: '2025-01-14',
  },
  {
    id: 'gc-004',
    card_number: 'GC-2025-1004',
    recipient_name: 'Grace Lee',
    recipient_email: 'grace@example.com',
    sender_name: 'Henry Davis',
    amount: 75.00,
    balance: 75.00,
    status: 'Active',
    issued_date: '2025-01-12',
    expiry_date: '2026-01-12',
    message: 'Thank you for everything!',
    delivery_method: 'SMS',
  },
  {
    id: 'gc-005',
    card_number: 'GC-2025-1005',
    recipient_name: 'Ivan Rodriguez',
    recipient_email: 'ivan@example.com',
    sender_name: 'Julia Garcia',
    amount: 150.00,
    balance: 90.00,
    status: 'Active',
    issued_date: '2025-01-08',
    expiry_date: '2026-01-08',
    message: 'Happy Holidays!',
    delivery_method: 'Email',
    last_used: '2025-01-15',
  },
  {
    id: 'gc-006',
    card_number: 'GC-2024-5678',
    recipient_name: 'Karen White',
    recipient_email: 'karen@example.com',
    sender_name: 'Larry Black',
    amount: 100.00,
    balance: 100.00,
    status: 'Expired',
    issued_date: '2024-01-10',
    expiry_date: '2025-01-10',
    message: 'Enjoy!',
    delivery_method: 'Email',
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const limit = searchParams.get('limit');
    const search = searchParams.get('search');

    // Try to fetch from Frappe first
    const useFrappe = await isFrappeAvailable();
    let giftCards = [];

    if (useFrappe) {
      try {
        // Build filters
        const filters: Record<string, any> = {};
        if (status) filters.status = status;
        // Note: Search would need to be handled differently in Frappe
        // (could use a custom method or multiple OR filters)

        // Fetch from Frappe
        const frappeData = await frappeClient.getList('Gift Card', {
          fields: ['*'],
          filters,
          limit: limit ? parseInt(limit) : 100,
          orderBy: 'issued_date desc',
        });

        giftCards = frappeData;
      } catch (error) {
        console.error('Failed to fetch from Frappe, using mock data:', error);
      }
    }

    // If Frappe is not available or fetch failed, use mock data
    if (giftCards.length === 0) {
      let filteredCards = [...mockGiftCards];

      // Filter by status
      if (status) {
        filteredCards = filteredCards.filter(card => card.status === status);
      }

      // Filter by search term (card number, recipient name, sender name)
      if (search) {
        const searchLower = search.toLowerCase();
        filteredCards = filteredCards.filter(card =>
          card.card_number.toLowerCase().includes(searchLower) ||
          card.recipient_name.toLowerCase().includes(searchLower) ||
          card.sender_name.toLowerCase().includes(searchLower)
        );
      }

      // Limit results
      if (limit) {
        filteredCards = filteredCards.slice(0, parseInt(limit));
      }

      // Sort by issued date (most recent first)
      filteredCards.sort((a, b) =>
        new Date(b.issued_date).getTime() - new Date(a.issued_date).getTime()
      );

      giftCards = filteredCards;
    }

    return NextResponse.json({
      data: giftCards,
      total: giftCards.length,
      source: useFrappe && giftCards.length > 0 ? 'frappe' : 'mock',
    });
  } catch (error) {
    console.error('Error fetching gift cards:', error);
    return NextResponse.json(
      { error: 'Failed to fetch gift cards' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.recipient_name || !body.amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create new gift card
    const newCard = {
      id: `gc-${Date.now()}`,
      card_number: `GC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Active',
      balance: body.amount,
      issued_date: new Date().toISOString().split('T')[0],
      expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 1 year from now
      ...body,
    };

    // In production, this would save to Frappe:
    // const response = await fetch(`${process.env.FRAPPE_API_URL}/api/resource/Gift Card`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(newCard),
    // });

    return NextResponse.json({
      data: newCard,
      message: 'Gift card created successfully',
    });
  } catch (error) {
    console.error('Error creating gift card:', error);
    return NextResponse.json(
      { error: 'Failed to create gift card' },
      { status: 500 }
    );
  }
}

