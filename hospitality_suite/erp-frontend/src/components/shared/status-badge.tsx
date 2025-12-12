import React from 'react';

type StatusVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'purple';

interface StatusBadgeProps {
  status: string;
  variant?: StatusVariant;
}

const variantStyles: Record<StatusVariant, string> = {
  success: 'bg-green-100 text-green-800 border-green-200',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  danger: 'bg-red-100 text-red-800 border-red-200',
  info: 'bg-blue-100 text-blue-800 border-blue-200',
  neutral: 'bg-gray-100 text-gray-800 border-gray-200',
  purple: 'bg-purple-100 text-purple-800 border-purple-200',
};

export function StatusBadge({ status, variant = 'neutral' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variantStyles[variant]}`}
    >
      {status}
    </span>
  );
}

// Predefined status badges
export const OrderStatus = ({ status }: { status: string }) => {
  const variants: Record<string, StatusVariant> = {
    pending: 'warning',
    confirmed: 'info',
    processing: 'purple',
    shipped: 'info',
    delivered: 'success',
    cancelled: 'danger',
  };
  return <StatusBadge status={status} variant={variants[status.toLowerCase()] || 'neutral'} />;
};

export const PaymentStatus = ({ status }: { status: string }) => {
  const variants: Record<string, StatusVariant> = {
    paid: 'success',
    pending: 'warning',
    overdue: 'danger',
    cancelled: 'neutral',
  };
  return <StatusBadge status={status} variant={variants[status.toLowerCase()] || 'neutral'} />;
};

export const StockStatus = ({ status }: { status: string }) => {
  const variants: Record<string, StatusVariant> = {
    'in stock': 'success',
    'low stock': 'warning',
    'out of stock': 'danger',
  };
  return <StatusBadge status={status} variant={variants[status.toLowerCase()] || 'neutral'} />;
};

