'use client';

import { useState } from 'react';
import { Check, Trash, Mail, Send, Archive, Download, MoreHorizontal } from 'lucide-react';
import { Button } from './button';
import toast from 'react-hot-toast';

interface BulkActionsProps {
  selectedCount: number;
  totalCount: number;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onDelete?: () => void;
  onExport?: () => void;
  onEmail?: () => void;
  onArchive?: () => void;
  customActions?: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    variant?: 'primary' | 'danger' | 'warning';
  }>;
}

export function BulkActions({
  selectedCount,
  totalCount,
  onSelectAll,
  onDeselectAll,
  onDelete,
  onExport,
  onEmail,
  onArchive,
  customActions = [],
}: BulkActionsProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAction = async (action: () => void, successMessage: string) => {
    setIsProcessing(true);
    try {
      await action();
      toast.success(successMessage);
      onDeselectAll();
    } catch (error) {
      toast.error('Action failed');
    } finally {
      setIsProcessing(false);
    }
  };

  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-gray-900 text-white rounded-lg shadow-2xl px-6 py-4 flex items-center gap-4 animate-slide-in-up">
        {/* Selection Info */}
        <div className="flex items-center gap-3 border-r border-gray-700 pr-4">
          <Check className="h-5 w-5 text-green-400" />
          <span className="font-medium">
            {selectedCount} selected
          </span>
          {selectedCount < totalCount && (
            <button
              onClick={onSelectAll}
              className="text-sm text-blue-400 hover:text-blue-300 underline"
            >
              Select all {totalCount}
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {onExport && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleAction(onExport, `Exported ${selectedCount} items`)}
              isLoading={isProcessing}
              leftIcon={<Download className="h-4 w-4" />}
              className="text-white hover:bg-gray-800"
            >
              Export
            </Button>
          )}

          {onEmail && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleAction(onEmail, `Email sent to ${selectedCount} recipients`)}
              isLoading={isProcessing}
              leftIcon={<Mail className="h-4 w-4" />}
              className="text-white hover:bg-gray-800"
            >
              Email
            </Button>
          )}

          {onArchive && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleAction(onArchive, `Archived ${selectedCount} items`)}
              isLoading={isProcessing}
              leftIcon={<Archive className="h-4 w-4" />}
              className="text-white hover:bg-gray-800"
            >
              Archive
            </Button>
          )}

          {customActions.map((action, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              onClick={() => handleAction(action.onClick, `Action completed on ${selectedCount} items`)}
              isLoading={isProcessing}
              leftIcon={action.icon}
              className={`text-white hover:bg-gray-800 ${
                action.variant === 'danger' ? 'hover:bg-red-900' : ''
              }`}
            >
              {action.label}
            </Button>
          ))}

          {onDelete && (
            <>
              <div className="h-6 w-px bg-gray-700 mx-2" />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  if (confirm(`Delete ${selectedCount} items? This cannot be undone.`)) {
                    handleAction(onDelete, `Deleted ${selectedCount} items`);
                  }
                }}
                isLoading={isProcessing}
                leftIcon={<Trash className="h-4 w-4" />}
                className="text-red-400 hover:bg-red-900"
              >
                Delete
              </Button>
            </>
          )}
        </div>

        {/* Close Button */}
        <button
          onClick={onDeselectAll}
          className="ml-2 text-gray-400 hover:text-white transition-colors"
          aria-label="Deselect all"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

/**
 * Hook to manage bulk selection
 */
export function useBulkSelection<T extends { id: string }>(items: T[]) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const selectAll = () => {
    setSelectedIds(new Set(items.map((item) => item.id)));
  };

  const deselectAll = () => {
    setSelectedIds(new Set());
  };

  const isSelected = (id: string) => selectedIds.has(id);

  const selectedItems = items.filter((item) => selectedIds.has(item.id));

  return {
    selectedIds,
    selectedCount: selectedIds.size,
    toggleSelection,
    selectAll,
    deselectAll,
    isSelected,
    selectedItems,
  };
}

