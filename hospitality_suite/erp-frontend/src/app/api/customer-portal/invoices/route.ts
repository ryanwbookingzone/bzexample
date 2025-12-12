import { NextRequest, NextResponse } from 'next/server';

/**
 * Customer Payment Portal API - Invoice Management
 * 
 * GET /api/customer-portal/invoices?customerId=CUST-123&email=customer@example.com
 * Returns: List of invoices for customer with payment status
 */

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const customerId = searchParams.get('customerId');
    const email = searchParams.get('email');
    const phone = searchParams.get('phone');

    // Validate: Must provide at least one identifier
    if (!customerId && !email && !phone) {
      return NextResponse.json(
        { error: 'Must provide customerId, email, or phone' },
        { status: 400 }
      );
    }

    // TODO: Replace with actual Frappe API call
    // For now, return mock data structure
    const mockInvoices = [
      {
        invoiceId: 'INV-2025-001',
        bookingId: 'BOOK-2025-123',
        invoiceDate: '2025-02-01',
        dueDate: '2025-02-15',
        status: 'Unpaid',
        subtotal: 125.00,
        tax: 10.00,
        serviceFee: 4.38,
        total: 139.38,
        amountPaid: 0.00,
        balanceDue: 139.38,
        items: [
          { description: 'Skating Session (2 hours)', quantity: 2, price: 25.00, amount: 50.00 },
          { description: 'Skate Rentals', quantity: 2, price: 5.00, amount: 10.00 },
          { description: 'Arcade Credits ($25 card)', quantity: 1, price: 25.00, amount: 25.00 },
          { description: 'Food & Beverage', quantity: 1, price: 40.00, amount: 40.00 },
        ],
        downloadUrl: '/api/customer-portal/invoices/INV-2025-001/pdf',
      },
      {
        invoiceId: 'INV-2025-002',
        bookingId: 'BOOK-2025-456',
        invoiceDate: '2025-01-15',
        dueDate: '2025-01-29',
        status: 'Paid',
        subtotal: 299.00,
        tax: 23.92,
        serviceFee: 10.47,
        total: 333.39,
        amountPaid: 333.39,
        balanceDue: 0.00,
        paidDate: '2025-01-16',
        paymentMethod: 'Credit Card ****4242',
        items: [
          { description: 'Birthday Party Package (15 guests)', quantity: 1, price: 299.00, amount: 299.00 },
        ],
        downloadUrl: '/api/customer-portal/invoices/INV-2025-002/pdf',
      },
    ];

    // Filter by identifier (in production, query Frappe database)
    const invoices = mockInvoices; // TODO: Implement Frappe filter logic

    return NextResponse.json({
      success: true,
      customerId: customerId || 'LOOKUP_FROM_EMAIL',
      customerName: 'Sarah Johnson', // TODO: Get from Frappe
      invoices,
      summary: {
        totalInvoices: invoices.length,
        unpaidCount: invoices.filter(i => i.status === 'Unpaid').length,
        totalBalanceDue: invoices.reduce((sum, inv) => sum + inv.balanceDue, 0),
        overdueCount: invoices.filter(i => 
          i.status === 'Unpaid' && new Date(i.dueDate) < new Date()
        ).length,
      },
    });

  } catch (error) {
    console.error('Error fetching invoices:', error);
    return NextResponse.json(
      { error: 'Failed to fetch invoices' },
      { status: 500 }
    );
  }
}

