'use client';

import { useState, useEffect } from 'react';
import { Building2, Check, AlertCircle, Trash2, Plus } from 'lucide-react';
import { plaidClient, PlaidAccount } from '@/lib/plaid-client';

/**
 * ACH Autopay Setup Component
 * 
 * Allows customers to:
 * - Link bank accounts via Plaid
 * - Set up autopay for memberships
 * - Manage linked accounts
 * - Set autopay preferences
 */

interface ACHAutopaySetupProps {
  customerId: string;
  membershipId?: string;
  onAutopayEnabled?: (accountId: string) => void;
}

export function ACHAutopaySetup({
  customerId,
  membershipId,
  onAutopayEnabled,
}: ACHAutopaySetupProps) {
  const [linkedAccounts, setLinkedAccounts] = useState<PlaidAccount[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState<string>('');
  const [autopayEnabled, setAutopayEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLinkedAccounts();
  }, [customerId]);

  async function fetchLinkedAccounts() {
    try {
      setLoading(true);
      const accounts = await plaidClient.getLinkedAccounts(customerId);
      setLinkedAccounts(accounts);
      
      // Check if autopay already enabled
      // TODO: Fetch from Frappe Customer settings
      const existingAutopay = false; // await getAutopayStatus(customerId);
      setAutopayEnabled(existingAutopay);
      
      setError('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddBankAccount() {
    try {
      setError('');
      
      await plaidClient.openLinkWidget(
        customerId,
        async (publicToken, metadata) => {
          // Exchange token and save account
          const result = await plaidClient.exchangePublicToken(publicToken, customerId);
          
          // Refresh accounts list
          await fetchLinkedAccounts();
          
          alert(`Bank account linked successfully: ${metadata.institution.name}`);
        },
        (error, metadata) => {
          if (error) {
            setError(`Failed to link bank account: ${error.error_message}`);
          }
        }
      );
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleRemoveAccount(accountId: string) {
    if (!confirm('Are you sure you want to remove this bank account?')) {
      return;
    }

    try {
      await plaidClient.removeAccount(customerId, accountId);
      await fetchLinkedAccounts();
      
      if (selectedAccountId === accountId) {
        setSelectedAccountId('');
        setAutopayEnabled(false);
      }
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleEnableAutopay() {
    if (!selectedAccountId) {
      setError('Please select a bank account first');
      return;
    }

    try {
      // TODO: Save autopay settings to Frappe
      // await frappe.db.set_value('Customer', customerId, {
      //   autopay_enabled: 1,
      //   autopay_account_id: selectedAccountId,
      //   autopay_membership_id: membershipId,
      // });

      setAutopayEnabled(true);
      
      if (onAutopayEnabled) {
        onAutopayEnabled(selectedAccountId);
      }

      alert('Autopay enabled successfully! Your membership will renew automatically.');
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleDisableAutopay() {
    if (!confirm('Are you sure you want to disable autopay?')) {
      return;
    }

    try {
      // TODO: Disable in Frappe
      // await frappe.db.set_value('Customer', customerId, {
      //   autopay_enabled: 0,
      // });

      setAutopayEnabled(false);
      alert('Autopay disabled. You will need to pay manually each month.');
    } catch (err: any) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-2/3 mb-8"></div>
          <div className="space-y-4">
            <div className="h-20 bg-gray-200 rounded"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-semibold text-gray-900">ACH Autopay</h3>
          <p className="text-gray-600 mt-1">
            Save on fees! ACH payments cost $0.50 vs $1.45 for credit cards.
          </p>
        </div>
        {autopayEnabled && (
          <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg flex items-center space-x-2">
            <Check className="h-5 w-5" />
            <span className="font-semibold">Autopay Enabled</span>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {/* Linked Bank Accounts */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-900">Your Bank Accounts</h4>
          <button
            onClick={handleAddBankAccount}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Bank Account</span>
          </button>
        </div>

        {linkedAccounts.length === 0 ? (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No bank accounts linked yet</p>
            <button
              onClick={handleAddBankAccount}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
            >
              Link Your First Account
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {linkedAccounts.map(account => (
              <div
                key={account.accountId}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  selectedAccountId === account.accountId
                    ? 'border-purple-600 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedAccountId(account.accountId)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      selectedAccountId === account.accountId
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {account.bankName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {account.accountType === 'checking' ? 'Checking' : 'Savings'} Account ••••{account.mask}
                      </p>
                      {account.verificationStatus === 'verified' ? (
                        <span className="text-xs text-green-600 font-semibold flex items-center mt-1">
                          <Check className="h-3 w-3 mr-1" />
                          Verified
                        </span>
                      ) : account.verificationStatus === 'pending' ? (
                        <span className="text-xs text-orange-600 font-semibold">
                          Verification Pending
                        </span>
                      ) : (
                        <span className="text-xs text-red-600 font-semibold">
                          Verification Failed
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedAccountId === account.accountId && (
                      <div className="bg-purple-600 text-white rounded-full p-1">
                        <Check className="h-4 w-4" />
                      </div>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveAccount(account.accountId);
                      }}
                      className="text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Autopay Toggle */}
      {linkedAccounts.length > 0 && (
        <div className="border-t pt-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="bg-blue-600 text-white rounded-full p-3">
                  <Building2 className="h-6 w-6" />
                </div>
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Enable Automatic Payments
                </h4>
                <p className="text-gray-600 mb-4">
                  Your membership will automatically renew each month from your selected bank account. 
                  No more manual payments - set it and forget it!
                </p>
                <ul className="text-sm text-gray-600 space-y-2 mb-6">
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Save $0.95 per payment (ACH vs credit card)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Never miss a payment - stay active automatically</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Cancel anytime - no commitments</span>
                  </li>
                </ul>

                {autopayEnabled ? (
                  <button
                    onClick={handleDisableAutopay}
                    className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 font-semibold"
                  >
                    Disable Autopay
                  </button>
                ) : (
                  <button
                    onClick={handleEnableAutopay}
                    disabled={!selectedAccountId}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    {selectedAccountId ? 'Enable Autopay' : 'Select Account First'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Security Notice */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-xs text-gray-600">
          🔒 <strong>Secure & Safe:</strong> We use Plaid's bank-level encryption to protect your information. 
          We never store your bank login credentials. You can remove your bank account at any time.
        </p>
      </div>
    </div>
  );
}

