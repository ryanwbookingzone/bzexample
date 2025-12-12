"use client";

import { useState } from "react";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import { DataTable, Column } from "@/shared/components/data-display/DataTable";
import { Plus, Package, Edit, Trash, Copy, Eye, EyeOff, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAddons } from '@/lib/hooks';
import { TableSkeleton } from '@/shared/components/ui/skeleton';
import toast from '@/shared/components/ui/toast';

interface AddonItem {
  id: string;
  item_name: string;
  category: string;
  base_price: number;
  time_frame: string;
  stock: number;
  available: number;
  active: boolean;
  image_url?: string;
}

const PriceFrameBadge = ({ frame }: { frame: string }) => {
  const colors: Record<string, string> = {
    ONE_TIME: "bg-blue-100 text-blue-700",
    PER_HOUR: "bg-purple-100 text-purple-700",
    PER_GAME: "bg-green-100 text-green-700",
    PER_PERSON: "bg-orange-100 text-orange-700",
  };

  const labels: Record<string, string> = {
    ONE_TIME: "One Time",
    PER_HOUR: "Per Hour",
    PER_GAME: "Per Game",
    PER_PERSON: "Per Person",
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[frame]}`}>
      {labels[frame]}
    </span>
  );
};

const StockBadge = ({ stock, available }: { stock: number; available: number }) => {
  if (stock === 0) {
    return <span className="text-sm text-gray-500">Not tracked</span>;
  }

  const percentage = (available / stock) * 100;
  let color = "text-green-600";
  if (percentage < 20) color = "text-red-600";
  else if (percentage < 50) color = "text-yellow-600";

  return (
    <div>
      <span className={`font-medium ${color}`}>{available} / {stock}</span>
      <span className="text-sm text-gray-500 ml-2">({percentage.toFixed(0)}%)</span>
    </div>
  );
};

export default function AddonItemsPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  
  // Fetch add-ons with SWR
  const { addons: apiAddons, isLoading, isError, mutate } = useAddons();

  // Transform API data to match component's AddonItem interface
  const mockAddons: AddonItem[] = (apiAddons || []).map(addon => ({
    id: addon.id,
    item_name: addon.name,
    category: addon.category || 'Uncategorized',
    base_price: addon.price || 0,
    time_frame: addon.pricing_type === 'per_hour' ? 'PER_HOUR' : 'ONE_TIME',
    stock: 0, // Not tracked in API yet
    available: 0, // Not tracked in API yet
    active: addon.is_active !== undefined ? addon.is_active : true,
    image_url: addon.image_url,
  }));

  // Calculate stats from real data
  const stats = {
    total: mockAddons.length,
    active: mockAddons.filter(a => a.active).length,
    categories: [...new Set(mockAddons.map(a => a.category))].length,
  };

  const columns: Column<AddonItem>[] = [
    {
      key: "item_name",
      label: "Item Name",
      render: (item) => (
        <div className="flex items-center gap-3">
          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.item_name}
              className="w-10 h-10 rounded-lg object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <Package className="w-5 h-5 text-gray-400" />
            </div>
          )}
          <div>
            <div className="font-medium text-gray-900">{item.item_name}</div>
            <div className="text-sm text-gray-500">{item.category}</div>
          </div>
        </div>
      ),
    },
    {
      key: "base_price",
      label: "Price",
      render: (item) => (
        <div>
          <div className="font-medium text-gray-900">${item.base_price?.toFixed(2) || '0.00'}</div>
          <PriceFrameBadge frame={item.time_frame} />
        </div>
      ),
    },
    {
      key: "stock",
      label: "Stock",
      render: (item) => <StockBadge stock={item.stock} available={item.available} />,
    },
    {
      key: "active",
      label: "Status",
      render: (item) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            item.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
          }`}
        >
          {item.active ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (item) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/products/addons/${item.id}/edit`);
            }}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Handle duplicate
            }}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            title="Duplicate"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Handle toggle active
            }}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            title={item.active ? "Deactivate" : "Activate"}
          >
            {item.active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Handle delete
            }}
            className="p-2 text-red-400 hover:text-red-600 rounded-lg hover:bg-red-50"
            title="Delete"
          >
            <Trash className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Addon Items"
        description="Manage purchasable add-on items (food, equipment, upgrades, etc.)"
        breadcrumbs={[{ label: "Products" }, { label: "Addon Items" }]}
        action={
          <button
            onClick={() => router.push("/products/addons/new")}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Addon Item
          </button>
        }
      />

      <div className="p-6 space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Items</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">{stats.categories} categories</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Items</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.active}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-sm text-green-600 mt-2">
              {stats.total > 0 ? ((stats.active / stats.total) * 100).toFixed(1) : 0}% active
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Low Stock</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">3</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <p className="text-sm text-yellow-600 mt-2">Requires attention</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg. Price</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">$18.50</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Across all items</p>
          </div>
        </div>

        {/* Filters */}
        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search
              </label>
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">All Categories</option>
                <option value="food">Food</option>
                <option value="beverage">Beverage</option>
                <option value="equipment">Equipment</option>
                <option value="party-supplies">Party Supplies</option>
                <option value="time-extension">Time Extension</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price Frame
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                <option value="all">All Types</option>
                <option value="one_time">One Time</option>
                <option value="per_hour">Per Hour</option>
                <option value="per_game">Per Game</option>
                <option value="per_person">Per Person</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="low-stock">Low Stock</option>
              </select>
            </div>
          </div>
        </SectionCard>

        {/* Items Table */}
        <SectionCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">All Add-on Items</h3>
            <button
              onClick={() => mutate()}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              aria-label="Refresh add-ons"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>

          {isLoading ? (
            <TableSkeleton rows={5} columns={6} />
          ) : isError ? (
            <div className="text-center py-12">
              <p className="text-lg font-semibold text-red-600 mb-4">Failed to load add-ons</p>
              <button
                onClick={() => mutate()}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Retry
              </button>
            </div>
          ) : mockAddons.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-semibold text-gray-600 mb-2">No add-ons found</p>
              <p className="text-sm text-gray-500 mb-4">Create your first add-on item to get started</p>
              <button
                onClick={() => router.push("/products/addons/new")}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Create Add-on
              </button>
            </div>
          ) : (
            <DataTable
              data={mockAddons}
              columns={columns}
              onRowClick={(item) => router.push(`/products/addons/${item.id}`)}
              pagination={{
                currentPage,
                totalPages: Math.ceil(mockAddons.length / 10),
                onPageChange: setCurrentPage,
              }}
            />
          )}
        </SectionCard>
      </div>
    </PageContainer>
  );
}

