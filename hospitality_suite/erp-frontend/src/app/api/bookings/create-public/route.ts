import { NextRequest, NextResponse } from 'next/server';

/**
 * Public Booking Creation API
 * 
 * POST /api/bookings/create-public
 * Body: { activities, date, time, guestCount, addons, customer, total }
 * Returns: Booking confirmation with booking ID
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      activities,
      date,
      time,
      guestCount,
      addons,
      customer,
      subtotal,
      total,
      paymentMethod, // 'card' | 'pay_later'
      paymentToken,  // Stripe token if paying now
    } = body;

    // Validation
    if (!activities || activities.length === 0) {
      return NextResponse.json(
        { error: 'At least one activity required' },
        { status: 400 }
      );
    }

    if (!date || !time) {
      return NextResponse.json(
        { error: 'Date and time required' },
        { status: 400 }
      );
    }

    if (!customer || !customer.email || !customer.name) {
      return NextResponse.json(
        { error: 'Customer name and email required' },
        { status: 400 }
      );
    }

    // Check availability (TODO: Implement real availability checking)
    const isAvailable = await checkAvailability(activities, date, time);
    if (!isAvailable) {
      return NextResponse.json(
        { error: 'Selected time slot is no longer available' },
        { status: 409 }
      );
    }

    // Create booking in Frappe
    const bookingId = `BOOK-${Date.now()}`;
    
    // TODO: Create actual Frappe Booking document
    const booking = {
      bookingId,
      activities: activities.map((a: any) => ({
        serviceId: a.id,
        serviceName: a.name,
        duration: a.duration,
        price: a.basePrice,
        requiresWaiver: a.requiresWaiver,
      })),
      bookingDate: date,
      bookingTime: time,
      guestCount,
      addons: addons.map((addon: any) => ({
        addonId: addon.id,
        name: addon.name,
        quantity: addon.quantity,
        price: addon.price,
        total: addon.price * addon.quantity,
      })),
      customer: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone || '',
      },
      subtotal,
      serviceFee: subtotal * 0.035,
      tax: (subtotal + subtotal * 0.035) * 0.08,
      total,
      status: paymentMethod === 'pay_later' ? 'Pending Payment' : 'Confirmed',
      paymentStatus: paymentMethod === 'pay_later' ? 'Unpaid' : 'Paid',
      createdAt: new Date().toISOString(),
    };

    // Process payment if paying now
    if (paymentMethod === 'card' && paymentToken) {
      const paymentResult = await processPayment(bookingId, total, paymentToken);
      
      if (!paymentResult.success) {
        return NextResponse.json(
          { error: 'Payment failed. Please try again.' },
          { status: 402 }
        );
      }

      booking.status = 'Confirmed';
      booking.paymentStatus = 'Paid';
    }

    // Send confirmation email
    await sendBookingConfirmationEmail(customer.email, booking);

    // If waivers required, send waiver link
    const requiresWaiver = activities.some((a: any) => a.requiresWaiver);
    if (requiresWaiver) {
      await sendWaiverLink(customer.email, bookingId);
    }

    return NextResponse.json({
      success: true,
      bookingId,
      status: booking.status,
      total: booking.total,
      confirmationNumber: bookingId,
      requiresWaiver,
      waiverUrl: requiresWaiver ? `/waivers/sign?bookingId=${bookingId}` : null,
      customerPortalUrl: `/customer-portal?email=${encodeURIComponent(customer.email)}`,
      message: paymentMethod === 'pay_later' 
        ? 'Booking created! Please pay online or at check-in.'
        : 'Booking confirmed! See you soon!',
    });

  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Failed to create booking. Please try again.' },
      { status: 500 }
    );
  }
}

// Helper functions

async function checkAvailability(
  activities: any[],
  date: string,
  time: string
): Promise<boolean> {
  // TODO: Query Frappe to check resource availability
  // For now, return true (always available)
  console.log('Checking availability:', { activities, date, time });
  return true;
}

async function processPayment(
  bookingId: string,
  amount: number,
  token: string
): Promise<{ success: boolean; transactionId?: string }> {
  // TODO: Integrate with Stripe
  console.log('Processing payment:', { bookingId, amount, token });
  
  return {
    success: true,
    transactionId: `TXN-${Date.now()}`,
  };
}

async function sendBookingConfirmationEmail(
  email: string,
  booking: any
): Promise<void> {
  // TODO: Integrate with SendGrid/Resend
  console.log('Sending confirmation email to:', email);
  console.log('Booking details:', booking);
}

async function sendWaiverLink(
  email: string,
  bookingId: string
): Promise<void> {
  // TODO: Send email with waiver link
  console.log('Sending waiver link to:', email, 'for booking:', bookingId);
}

