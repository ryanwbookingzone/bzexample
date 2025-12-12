'use client';

import { TransactionList } from '@/modules/finance/components/transaction-list';

export default function FinancePage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Finance & Accounting</h1>
        <p className="text-gray-600 mt-1">Manage general ledger and financial transactions</p>
      </div>
      <TransactionList />
    </div>
  );
}

