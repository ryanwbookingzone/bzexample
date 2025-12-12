'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface GiftCard {
  id: string;
  cardNumber: string;
  recipient: string;
  purchasedBy: string;
  initialValue: number;
  currentBalance: number;
  purchaseDate: string;
  expiryDate: string;
  status: string;
}

export default function GiftCardsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<GiftCard | null>(null);

  const [giftCards, setGiftCards] = useState<GiftCard[]>([
    {
      id: '1',
      cardNumber: 'GC-2025-001234',
      recipient: 'John Smith',
      purchasedBy: 'Corporate - MGM',
      initialValue: 500,
      currentBalance: 350,
      purchaseDate: '2025-01-15',
      expiryDate: '2026-01-15',
      status: 'Active',
    },
    {
      id: '2',
      cardNumber: 'GC-2025-001235',
      recipient: 'Sarah Johnson',
      purchasedBy: 'Jane Doe',
      initialValue: 250,
      currentBalance: 0,
      purchaseDate: '2025-01-10',
      expiryDate: '2026-01-10',
      status: 'Redeemed',
    },
    {
      id: '3',
      cardNumber: 'GC-2025-001236',
      recipient: 'Michael Brown',
      purchasedBy: 'Corporate - Caesars',
      initialValue: 1000,
      currentBalance: 1000,
      purchaseDate: '2025-01-20',
      expiryDate: '2026-01-20',
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'cardNumber', label: 'Card Number' },
    { key: 'recipient', label: 'Recipient' },
    { key: 'purchasedBy', label: 'Purchased By' },
    {
      key: 'initialValue',
      label: 'Initial Value',
      render: (row: GiftCard) => `$${row.initialValue.toLocaleString()}`,
    },
    {
      key: 'currentBalance',
      label: 'Balance',
      render: (row: GiftCard) => `$${row.currentBalance.toLocaleString()}`,
    },
    { key: 'purchaseDate', label: 'Purchase Date' },
    { key: 'expiryDate', label: 'Expiry Date' },
    {
      key: 'status',
      label: 'Status',
      render: (row: GiftCard) => {
        const variant =
          row.status === 'Active' ? 'success' : row.status === 'Redeemed' ? 'neutral' : 'danger';
        return <StatusBadge status={row.status} variant={variant} />;
      },
    },
  ];

  const formFields = [
    { name: 'cardNumber', label: 'Card Number', type: 'text' as const, required: true },
    { name: 'recipient', label: 'Recipient Name', type: 'text' as const, required: true },
    { name: 'purchasedBy', label: 'Purchased By', type: 'text' as const, required: true },
    { name: 'initialValue', label: 'Initial Value', type: 'number' as const, required: true },
    { name: 'currentBalance', label: 'Current Balance', type: 'number' as const, required: true },
    { name: 'purchaseDate', label: 'Purchase Date', type: 'date' as const, required: true },
    { name: 'expiryDate', label: 'Expiry Date', type: 'date' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Redeemed', label: 'Redeemed' },
        { value: 'Expired', label: 'Expired' },
        { value: 'Cancelled', label: 'Cancelled' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingCard(null);
    setIsModalOpen(true);
  };

  const handleEdit = (card: GiftCard) => {
    setEditingCard(card);
    setIsModalOpen(true);
  };

  const handleDelete = (card: GiftCard) => {
    if (confirm(`Delete gift card ${card.cardNumber}?`)) {
      setGiftCards(giftCards.filter((c) => c.id !== card.id));
      toast.success('Gift card deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingCard) {
      setGiftCards(giftCards.map((c) => (c.id === editingCard.id ? { ...c, ...data } : c)));
      toast.success('Gift card updated successfully');
    } else {
      const newCard: GiftCard = {
        id: Date.now().toString(),
        ...data,
      };
      setGiftCards([...giftCards, newCard]);
      toast.success('Gift card created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Gift Cards"
        description="Manage gift card sales and balances"
        columns={columns}
        data={giftCards}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search gift cards..."
        addButtonLabel="New Gift Card"
      />

      <FormModal
        title={editingCard ? 'Edit Gift Card' : 'New Gift Card'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingCard || {}}
      />
    </>
  );
}
