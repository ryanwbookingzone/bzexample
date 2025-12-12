import { NextRequest, NextResponse } from 'next/server';

/**
 * Customer Payment Portal API - Invoice Payment
 * 
 * POST /api/customer-portal/pay-invoice
 * Body: { invoiceId, amount, paymentMethod, cardToken, saveCard }
 * Returns: Payment confirmation with transaction ID
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      invoiceId, 
      amount, 
      paymentMethodType, // 'card' | 'ach' | 'wallet'
      cardToken,         // Stripe token
      achToken,          // Plaid token
      walletId,          // Game card ID
      savePaymentMethod,
      customerId,
      email,
    } = body;

    // Validation
    if (!invoiceId || !amount || !paymentMethodType) {
      return NextResponse.json(
        { error: 'Missing required fields: invoiceId, amount, paymentMethodType' },
        { status: 400 }
      );
    }

    if (amount <= 0) {
      return NextResponse.json(
        { error: 'Amount must be greater than zero' },
        { status: 400 }
      );
    }

    // Process payment based on method type
    let paymentResult;

    switch (paymentMethodType) {
      case 'card':
        if (!cardToken) {
          return NextResponse.json(
            { error: 'Card token required for card payments' },
            { status: 400 }
          );
        }
        paymentResult = await processCardPayment(invoiceId, amount, cardToken, savePaymentMethod);
        break;

      case 'ach':
        if (!achToken) {
          return NextResponse.json(
            { error: 'ACH token required for bank payments' },
            { status: 400 }
          );
        }
        paymentResult = await processACHPayment(invoiceId, amount, achToken, savePaymentMethod);
        break;

      case 'wallet':
        if (!walletId) {
          return NextResponse.json(
            { error: 'Wallet ID required for wallet payments' },
            { status: 400 }
          );
        }
        paymentResult = await processWalletPayment(invoiceId, amount, walletId);
        break;

      default:
        return NextResponse.json(
          { error: `Unsupported payment method: ${paymentMethodType}` },
          { status: 400 }
        );
    }

    // Send confirmation email
    if (email) {
      await sendPaymentConfirmationEmail(email, invoiceId, amount, paymentResult.transactionId);
    }

    return NextResponse.json({
      success: true,
      transactionId: paymentResult.transactionId,
      invoiceId,
      amountPaid: amount,
      paymentMethod: paymentMethodType,
      paidAt: new Date().toISOString(),
      receiptUrl: `/api/customer-portal/receipts/${paymentResult.transactionId}/pdf`,
      message: 'Payment processed successfully',
    });

  } catch (error: any) {
    console.error('Error processing payment:', error);
    
    // Return user-friendly error messages
    if (error.code === 'card_declined') {
      return NextResponse.json(
        { error: 'Card was declined. Please try a different payment method.' },
        { status: 402 }
      );
    }

    if (error.code === 'insufficient_funds') {
      return NextResponse.json(
        { error: 'Insufficient funds in wallet. Please add funds or use a different payment method.' },
        { status: 402 }
      );
    }

    return NextResponse.json(
      { error: 'Payment processing failed. Please try again or contact support.' },
      { status: 500 }
    );
  }
}

// Helper functions (TODO: Implement with actual payment gateway integration)

async function processCardPayment(
  invoiceId: string, 
  amount: number, 
  cardToken: string, 
  saveCard: boolean
) {
  // TODO: Integrate with Stripe API
  console.log('Processing card payment:', { invoiceId, amount, cardToken, saveCard });
  
  return {
    transactionId: `TXN-${Date.now()}`,
    status: 'success',
    last4: '4242',
    brand: 'Visa',
  };
}

async function processACHPayment(
  invoiceId: string, 
  amount: number, 
  achToken: string, 
  saveAch: boolean
) {
  // TODO: Integrate with Stripe ACH or Plaid API
  console.log('Processing ACH payment:', { invoiceId, amount, achToken, saveAch });
  
  return {
    transactionId: `TXN-${Date.now()}`,
    status: 'pending', // ACH takes 3-5 business days
    bankName: 'Chase Bank',
    last4: '1234',
  };
}

async function processWalletPayment(
  invoiceId: string, 
  amount: number, 
  walletId: string
) {
  // TODO: Integrate with Game Card system (deduct from dollar_balance)
  console.log('Processing wallet payment:', { invoiceId, amount, walletId });
  
  return {
    transactionId: `TXN-${Date.now()}`,
    status: 'success',
    walletId,
    remainingBalance: 50.00 - amount,
  };
}

async function sendPaymentConfirmationEmail(
  email: string,
  invoiceId: string,
  amount: number,
  transactionId: string
) {
  // TODO: Integrate with SendGrid or Resend
  console.log('Sending confirmation email:', { email, invoiceId, amount, transactionId });
}

