'use client';

import React from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StockStatus } from '@/components/shared/status-badge';

interface StockBalance {
  id: string;
  itemCode: string;
  itemName: string;
  warehouse: string;
  quantity: number;
  reservedQty: number;
  availableQty: number;
  reorderLevel: number;
  unitPrice: number;
  totalValue: number;
  status: string;
}

export default function StockBalancePage() {
  const balances: StockBalance[] = [
    {
      id: '1',
      itemCode: 'ITM-001',
      itemName: 'Premium Linens Set',
      warehouse: 'Main Warehouse',
      quantity: 150,
      reservedQty: 20,
      availableQty: 130,
      reorderLevel: 50,
      unitPrice: 89.99,
      totalValue: 13498.5,
      status: 'In Stock',
    },
    {
      id: '2',
      itemCode: 'ITM-002',
      itemName: 'Bath Towel Premium',
      warehouse: 'Main Warehouse',
      quantity: 25,
      reservedQty: 10,
      availableQty: 15,
      reorderLevel: 50,
      unitPrice: 24.99,
      totalValue: 624.75,
      status: 'Low Stock',
    },
    {
      id: '3',
      itemCode: 'ITM-003',
      itemName: 'Cleaning Supplies Kit',
      warehouse: 'Main Warehouse',
      quantity: 0,
      reservedQty: 0,
      availableQty: 0,
      reorderLevel: 20,
      unitPrice: 45.00,
      totalValue: 0,
      status: 'Out of Stock',
    },
    {
      id: '4',
      itemCode: 'ITM-004',
      itemName: 'Room Furniture Set',
      warehouse: 'Main Warehouse',
      quantity: 85,
      reservedQty: 5,
      availableQty: 80,
      reorderLevel: 30,
      unitPrice: 1250.00,
      totalValue: 106250,
      status: 'In Stock',
    },
  ];

  const columns = [
    { key: 'itemCode', label: 'Item Code' },
    { key: 'itemName', label: 'Item Name' },
    { key: 'warehouse', label: 'Warehouse' },
    { key: 'quantity', label: 'Total Qty' },
    { key: 'reservedQty', label: 'Reserved' },
    { key: 'availableQty', label: 'Available' },
    { key: 'reorderLevel', label: 'Reorder Level' },
    {
      key: 'unitPrice',
      label: 'Unit Price',
      render: (row: StockBalance) => `$${row.unitPrice.toLocaleString()}`,
    },
    {
      key: 'totalValue',
      label: 'Total Value',
      render: (row: StockBalance) => `$${row.totalValue.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: StockBalance) => <StockStatus status={row.status} />,
    },
  ];

  return (
    <DataTable
      title="Stock Balance"
      description="View current stock levels and inventory valuation"
      columns={columns}
      data={balances}
      searchPlaceholder="Search stock balance..."
      showActions={false}
    />
  );
}
