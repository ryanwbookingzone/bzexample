import { NextRequest, NextResponse } from 'next/server';

/**
 * Plaid Token Exchange API
 * 
 * POST /api/plaid/exchange-token
 * Body: { publicToken, customerId }
 * Returns: { accessToken, itemId, accounts }
 * 
 * Exchanges Plaid public_token for access_token and saves to database
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { publicToken, customerId } = body;

    if (!publicToken || !customerId) {
      return NextResponse.json(
        { error: 'Missing publicToken or customerId' },
        { status: 400 }
      );
    }

    // TODO: Initialize Plaid client with server credentials
    // const plaidClient = new PlaidApi(...);
    
    // Exchange public_token for access_token
    // const response = await plaidClient.itemPublicTokenExchange({
    //   public_token: publicToken,
    // });

    // Mock response for now
    const exchangeResponse = {
      access_token: `access-sandbox-${Date.now()}`,
      item_id: `item-${Date.now()}`,
    };

    // Get account information
    // const accountsResponse = await plaidClient.accountsGet({
    //   access_token: exchangeResponse.access_token,
    // });

    // Mock accounts
    const accounts = [
      {
        accountId: `acc-${Date.now()}`,
        accountName: 'Checking Account',
        accountType: 'checking' as const,
        bankName: 'Chase Bank',
        mask: '1234',
        verificationStatus: 'verified' as const,
      },
    ];

    // TODO: Save to Frappe Customer Payment Method
    // await frappe.db.insert({
    //   doctype: 'Customer Payment Method',
    //   customer: customerId,
    //   payment_type: 'ACH',
    //   bank_name: accounts[0].bankName,
    //   account_mask: accounts[0].mask,
    //   account_type: accounts[0].accountType,
    //   plaid_access_token: exchangeResponse.access_token,
    //   plaid_item_id: exchangeResponse.item_id,
    //   plaid_account_id: accounts[0].accountId,
    //   is_default: 1,
    //   status: 'Active',
    // });

    console.log('Token exchanged successfully:', {
      customerId,
      accessToken: exchangeResponse.access_token,
      accounts,
    });

    return NextResponse.json({
      success: true,
      accessToken: exchangeResponse.access_token,
      itemId: exchangeResponse.item_id,
      accounts,
    });

  } catch (error: any) {
    console.error('Error exchanging Plaid token:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to exchange token' },
      { status: 500 }
    );
  }
}

