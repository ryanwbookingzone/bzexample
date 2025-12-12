/**
 * Plaid Integration for ACH Bank Account Linking
 * 
 * Usage:
 * 1. Customer clicks "Add Bank Account"
 * 2. Open Plaid Link widget
 * 3. Customer selects bank and authenticates
 * 4. Receive public_token from Plaid
 * 5. Exchange for access_token on backend
 * 6. Store account info for ACH payments
 */

export interface PlaidConfig {
  clientName: string;
  env: 'sandbox' | 'development' | 'production';
  publicKey: string;
  products: ('auth' | 'transactions')[];
  countryCodes: string[];
  language: string;
}

export interface PlaidAccount {
  accountId: string;
  accountName: string;
  accountType: 'checking' | 'savings';
  bankName: string;
  mask: string; // Last 4 digits
  verificationStatus: 'pending' | 'verified' | 'failed';
}

export class PlaidClient {
  private config: PlaidConfig;

  constructor(config?: Partial<PlaidConfig>) {
    this.config = {
      clientName: 'BookingZone',
      env: (process.env.NEXT_PUBLIC_PLAID_ENV as any) || 'sandbox',
      publicKey: process.env.NEXT_PUBLIC_PLAID_PUBLIC_KEY || '',
      products: ['auth'],
      countryCodes: ['US'],
      language: 'en',
      ...config,
    };
  }

  /**
   * Open Plaid Link widget for customer to link bank account
   */
  async openLinkWidget(
    customerId: string,
    onSuccess: (publicToken: string, metadata: any) => void,
    onExit?: (error: any, metadata: any) => void
  ): Promise<void> {
    // Load Plaid Link script dynamically
    if (typeof window === 'undefined') {
      throw new Error('Plaid Link can only be used in browser');
    }

    // Check if Plaid script already loaded
    if (!(window as any).Plaid) {
      await this.loadPlaidScript();
    }

    const Plaid = (window as any).Plaid;

    const linkHandler = Plaid.create({
      clientName: this.config.clientName,
      env: this.config.env,
      key: this.config.publicKey,
      product: this.config.products,
      countryCodes: this.config.countryCodes,
      language: this.config.language,
      
      // Called when user successfully links account
      onSuccess: (publicToken: string, metadata: any) => {
        console.log('Plaid Link success:', metadata);
        onSuccess(publicToken, metadata);
      },

      // Called when user exits Link
      onExit: (error: any, metadata: any) => {
        if (error) {
          console.error('Plaid Link error:', error);
        }
        if (onExit) {
          onExit(error, metadata);
        }
      },

      // Optional: Save Link state for re-initialization
      onLoad: () => {
        console.log('Plaid Link loaded');
      },
    });

    // Open the Link widget
    linkHandler.open();
  }

  /**
   * Load Plaid Link script from CDN
   */
  private loadPlaidScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.plaid.com/link/v2/stable/link-initialize.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Plaid script'));
      document.head.appendChild(script);
    });
  }

  /**
   * Exchange public_token for access_token (server-side only)
   */
  async exchangePublicToken(
    publicToken: string,
    customerId: string
  ): Promise<{
    accessToken: string;
    itemId: string;
    accounts: PlaidAccount[];
  }> {
    const response = await fetch('/api/plaid/exchange-token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ publicToken, customerId }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to exchange token');
    }

    return response.json();
  }

  /**
   * Get linked bank accounts for customer
   */
  async getLinkedAccounts(customerId: string): Promise<PlaidAccount[]> {
    const response = await fetch(`/api/plaid/accounts?customerId=${customerId}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch accounts');
    }

    const data = await response.json();
    return data.accounts;
  }

  /**
   * Remove linked bank account
   */
  async removeAccount(customerId: string, accountId: string): Promise<void> {
    const response = await fetch('/api/plaid/remove-account', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerId, accountId }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to remove account');
    }
  }

  /**
   * Verify bank account with micro-deposits (if needed)
   */
  async verifyMicroDeposits(
    customerId: string,
    accountId: string,
    amounts: [number, number]
  ): Promise<{ verified: boolean }> {
    const response = await fetch('/api/plaid/verify-microdeposits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerId, accountId, amounts }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Verification failed');
    }

    return response.json();
  }
}

// Singleton instance
export const plaidClient = new PlaidClient();

