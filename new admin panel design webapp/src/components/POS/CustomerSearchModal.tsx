import React, { useState } from 'react';
import { Search, User, X, Plus, Phone, Mail, Star, Shield, Loader2, AlertCircle } from 'lucide-react';
import { Customer } from '../../types';
import { useStore } from '../../store/useStore';
import { supabase } from '../../lib/supabase';

interface CustomerSearchModalProps {
  onClose: () => void;
  onSelect: (customer: Customer) => void;
}

export default function CustomerSearchModal({ onClose, onSelect }: CustomerSearchModalProps) {
  const { customers } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewCustomer, setShowNewCustomer] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState('');
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const filteredCustomers = customers.filter(customer => 
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone.includes(searchQuery)
  );

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone: string) => {
    return /^\+?[\d\s-()]{10,}$/.test(phone);
  };

  const handleCreateCustomer = async () => {
    try {
      setError('');
      setIsCreating(true);

      // Validate inputs
      if (!newCustomer.name.trim()) {
        throw new Error('Name is required');
      }
      if (!validateEmail(newCustomer.email)) {
        throw new Error('Please enter a valid email address');
      }
      if (!validatePhone(newCustomer.phone)) {
        throw new Error('Please enter a valid phone number');
      }

      // Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: newCustomer.email,
        password: crypto.randomUUID(), // Generate a random password
        options: {
          data: {
            name: newCustomer.name,
            phone: newCustomer.phone
          }
        }
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error('Failed to create user');

      // Create customer profile
      const { data: profileData, error: profileError } = await supabase
        .from('customer_profiles')
        .insert({
          id: authData.user.id,
          name: newCustomer.name,
          phone: newCustomer.phone,
          membership_level: 'standard',
          membership_points: 0
        })
        .select()
        .single();

      if (profileError) throw profileError;

      // Create customer object for the store
      const customer: Customer = {
        id: authData.user.id,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        membershipLevel: 'standard',
        membershipPoints: 0,
        visitHistory: [],
        totalSpent: new Decimal(0)
      };
      
      onSelect(customer);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create customer');
      setIsCreating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl mx-8 rounded-xl overflow-hidden shadow-hard animate-fade-in">
        <div className="p-6 flex justify-between items-center border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Select Customer</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {!showNewCustomer ? (
            <>
              <div className="flex gap-3 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search by name, email, or phone..."
                    className="input w-full pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button
                  onClick={() => setShowNewCustomer(true)}
                  className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  New Customer
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2">
                {filteredCustomers.map(customer => (
                  <button
                    key={customer.id}
                    onClick={() => onSelect(customer)}
                    className="bg-white p-4 rounded-lg border border-gray-200 text-left flex items-start gap-4 hover:border-primary-300 hover:shadow-soft transition-all duration-200"
                  >
                    <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-800 text-lg mb-1">{customer.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Shield className="w-4 h-4" />
                        <span className="capitalize">{customer.membershipLevel}</span>
                        <span className="text-primary-500">•</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-current text-warning-500" />
                          <span>{customer.membershipPoints} points</span>
                        </div>
                      </div>
                      <div className="space-y-1 text-sm text-gray-500">
                        <p className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {customer.phone}
                        </p>
                        <p className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          {customer.email}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer(prev => ({ ...prev, name: e.target.value }))}
                  className="input w-full"
                  placeholder="Enter customer name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={newCustomer.email}
                  onChange={(e) => setNewCustomer(prev => ({ ...prev, email: e.target.value }))}
                  className="input w-full"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={newCustomer.phone}
                  onChange={(e) => setNewCustomer(prev => ({ ...prev, phone: e.target.value }))}
                  className="input w-full"
                  placeholder="Enter phone number"
                />
              </div>

              {error && (
                <div className="text-danger-500 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-200">
          {showNewCustomer ? (
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowNewCustomer(false);
                  setError('');
                }}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateCustomer}
                disabled={isCreating || !newCustomer.name || !newCustomer.email || !newCustomer.phone}
                className="btn btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5" />
                    Create Customer
                  </>
                )}
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowNewCustomer(true)}
              className="btn btn-outline w-full flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create New Customer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}