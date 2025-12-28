'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Asset {
  id: string;
  assetTag: string;
  assetName: string;
  category: string;
  location: string;
  purchaseDate: string;
  purchaseCost: number;
  currentValue: number;
  status: string;
}

export default function AssetsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);

  const [assets, setAssets] = useState<Asset[]>([
    {
      id: '1',
      assetTag: 'AST-001',
      assetName: 'CNC Machine - Model X500',
      category: 'Machinery',
      location: 'Factory Floor A',
      purchaseDate: '2023-01-15',
      purchaseCost: 125000,
      currentValue: 100000,
      status: 'Operational',
    },
    {
      id: '2',
      assetTag: 'AST-002',
      assetName: 'Forklift - Toyota 8FG',
      category: 'Vehicles',
      location: 'Warehouse',
      purchaseDate: '2022-06-10',
      purchaseCost: 35000,
      currentValue: 28000,
      status: 'Operational',
    },
    {
      id: '3',
      assetTag: 'AST-003',
      assetName: 'Paint Spray System',
      category: 'Equipment',
      location: 'Paint Shop',
      purchaseDate: '2021-03-20',
      purchaseCost: 18000,
      currentValue: 12000,
      status: 'Maintenance',
    },
  ]);

  const columns = [
    { key: 'assetTag', label: 'Asset Tag' },
    { key: 'assetName', label: 'Asset Name' },
    { key: 'category', label: 'Category' },
    { key: 'location', label: 'Location' },
    {
      key: 'purchaseCost',
      label: 'Purchase Cost',
      render: (row: Asset) => `$${(row.purchaseCost / 1000).toFixed(0)}K`,
    },
    {
      key: 'currentValue',
      label: 'Current Value',
      render: (row: Asset) => `$${(row.currentValue / 1000).toFixed(0)}K`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Asset) => (
        <StatusBadge
          status={row.status}
          variant={row.status === 'Operational' ? 'success' : 'warning'}
        />
      ),
    },
  ];

  const formFields = [
    { name: 'assetTag', label: 'Asset Tag', type: 'text' as const, required: true },
    { name: 'assetName', label: 'Asset Name', type: 'text' as const, required: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Machinery', label: 'Machinery' },
        { value: 'Vehicles', label: 'Vehicles' },
        { value: 'Equipment', label: 'Equipment' },
        { value: 'Furniture', label: 'Furniture' },
        { value: 'IT Equipment', label: 'IT Equipment' },
      ],
    },
    { name: 'location', label: 'Location', type: 'text' as const, required: true },
    { name: 'purchaseDate', label: 'Purchase Date', type: 'date' as const, required: true },
    { name: 'purchaseCost', label: 'Purchase Cost', type: 'number' as const, required: true },
    { name: 'currentValue', label: 'Current Value', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Operational', label: 'Operational' },
        { value: 'Maintenance', label: 'Maintenance' },
        { value: 'Retired', label: 'Retired' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingAsset(null);
    setIsModalOpen(true);
  };

  const handleEdit = (asset: Asset) => {
    setEditingAsset(asset);
    setIsModalOpen(true);
  };

  const handleDelete = (asset: Asset) => {
    if (confirm(`Delete asset ${asset.assetName}?`)) {
      setAssets(assets.filter((a) => a.id !== asset.id));
      toast.success('Asset deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingAsset) {
      setAssets(assets.map((a) => (a.id === editingAsset.id ? { ...a, ...data } : a)));
      toast.success('Asset updated successfully');
    } else {
      const newAsset: Asset = {
        id: Date.now().toString(),
        assetTag: data.assetTag || '',
        assetName: data.assetName || '',
        category: data.category || '',
        location: data.location || '',
        purchaseDate: data.purchaseDate || '',
        purchaseCost: data.purchaseCost || 0,
        currentValue: data.currentValue || 0,
        status: data.status || 'Operational',
      };
      setAssets([...assets, newAsset]);
      toast.success('Asset created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Assets"
        description="Manage company fixed assets"
        columns={columns}
        data={assets}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search assets..."
        addButtonLabel="New Asset"
      />

      <FormModal
        title={editingAsset ? 'Edit Asset' : 'New Asset'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingAsset || {}}
      />
    </>
  );
}
