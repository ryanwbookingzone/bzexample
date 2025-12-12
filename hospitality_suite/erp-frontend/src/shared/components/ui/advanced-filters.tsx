'use client';

import { useState } from 'react';
import { Filter, X, Plus, Calendar, DollarSign, Users } from 'lucide-react';
import { Button, Badge } from './';
import { DateRangePicker } from './date-range-picker';

interface FilterRule {
  id: string;
  field: string;
  operator: string;
  value: any;
}

interface AdvancedFiltersProps {
  fields: Array<{
    key: string;
    label: string;
    type: 'text' | 'number' | 'date' | 'select' | 'boolean';
    options?: Array<{ value: string; label: string }>;
  }>;
  onApply: (filters: FilterRule[]) => void;
  onClear: () => void;
}

export function AdvancedFilters({ fields, onApply, onClear }: AdvancedFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [rules, setRules] = useState<FilterRule[]>([]);

  const operators = {
    text: [
      { value: 'contains', label: 'Contains' },
      { value: 'equals', label: 'Equals' },
      { value: 'startsWith', label: 'Starts with' },
      { value: 'endsWith', label: 'Ends with' },
    ],
    number: [
      { value: 'equals', label: 'Equals' },
      { value: 'gt', label: 'Greater than' },
      { value: 'lt', label: 'Less than' },
      { value: 'gte', label: 'Greater than or equal' },
      { value: 'lte', label: 'Less than or equal' },
    ],
    date: [
      { value: 'equals', label: 'On' },
      { value: 'before', label: 'Before' },
      { value: 'after', label: 'After' },
      { value: 'between', label: 'Between' },
    ],
    select: [
      { value: 'equals', label: 'Is' },
      { value: 'notEquals', label: 'Is not' },
    ],
    boolean: [
      { value: 'equals', label: 'Is' },
    ],
  };

  const addRule = () => {
    const newRule: FilterRule = {
      id: `rule-${Date.now()}`,
      field: fields[0]?.key || '',
      operator: 'equals',
      value: '',
    };
    setRules([...rules, newRule]);
  };

  const removeRule = (id: string) => {
    setRules(rules.filter((rule) => rule.id !== id));
  };

  const updateRule = (id: string, updates: Partial<FilterRule>) => {
    setRules(
      rules.map((rule) => (rule.id === id ? { ...rule, ...updates } : rule))
    );
  };

  const handleApply = () => {
    onApply(rules.filter((rule) => rule.value !== '' && rule.value !== null));
    setIsOpen(false);
  };

  const handleClear = () => {
    setRules([]);
    onClear();
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Filter className="h-4 w-4" />}
          onClick={() => setIsOpen(true)}
        >
          Advanced Filters
        </Button>
        {rules.length > 0 && (
          <Badge variant="primary" size="sm">
            {rules.length} active
          </Badge>
        )}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Filter className="h-6 w-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900">Advanced Filters</h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {rules.length === 0 ? (
            <div className="text-center py-12">
              <Filter className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No filter rules added yet</p>
              <Button
                variant="outline"
                leftIcon={<Plus className="h-4 w-4" />}
                onClick={addRule}
              >
                Add First Rule
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {rules.map((rule, index) => {
                const field = fields.find((f) => f.key === rule.field);
                const availableOperators = field
                  ? operators[field.type]
                  : operators.text;

                return (
                  <div
                    key={rule.id}
                    className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg"
                  >
                    {/* Field Select */}
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Field
                      </label>
                      <select
                        value={rule.field}
                        onChange={(e) =>
                          updateRule(rule.id, { field: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                      >
                        {fields.map((field) => (
                          <option key={field.key} value={field.key}>
                            {field.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Operator Select */}
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Operator
                      </label>
                      <select
                        value={rule.operator}
                        onChange={(e) =>
                          updateRule(rule.id, { operator: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                      >
                        {availableOperators.map((op) => (
                          <option key={op.value} value={op.value}>
                            {op.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Value Input */}
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Value
                      </label>
                      {field?.type === 'select' ? (
                        <select
                          value={rule.value}
                          onChange={(e) =>
                            updateRule(rule.id, { value: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                        >
                          <option value="">Select...</option>
                          {field.options?.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      ) : field?.type === 'boolean' ? (
                        <select
                          value={rule.value}
                          onChange={(e) =>
                            updateRule(rule.id, {
                              value: e.target.value === 'true',
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                        >
                          <option value="true">Yes</option>
                          <option value="false">No</option>
                        </select>
                      ) : (
                        <input
                          type={field?.type === 'number' ? 'number' : 'text'}
                          value={rule.value}
                          onChange={(e) =>
                            updateRule(rule.id, { value: e.target.value })
                          }
                          placeholder="Enter value..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                        />
                      )}
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeRule(rule.id)}
                      className="mt-6 text-gray-400 hover:text-red-600 transition-colors"
                      aria-label="Remove rule"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                );
              })}

              <Button
                variant="outline"
                size="sm"
                leftIcon={<Plus className="h-4 w-4" />}
                onClick={addRule}
              >
                Add Rule
              </Button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <Button variant="ghost" onClick={handleClear}>
            Clear All
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleApply}>
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

