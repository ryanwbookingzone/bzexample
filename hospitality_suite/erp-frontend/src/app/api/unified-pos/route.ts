import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Mock POS data - replace with actual data fetching logic
    const posData = {
      products: [],
      categories: ['food', 'beverage', 'tickets', 'packages', 'giftcards', 'services'],
      config: {
        tax_rate: 0.08,
        service_fee: 0.15,
        currency: 'USD',
      },
    };

    return NextResponse.json(posData);
  } catch (error) {
    console.error('Error fetching POS data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch POS data' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Handle POS transactions here
    console.log('POS transaction:', body);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Transaction processed successfully',
      transactionId: Date.now().toString(),
    });
  } catch (error) {
    console.error('Error processing POS transaction:', error);
    return NextResponse.json(
      { error: 'Failed to process transaction' },
      { status: 500 }
    );
  }
}

