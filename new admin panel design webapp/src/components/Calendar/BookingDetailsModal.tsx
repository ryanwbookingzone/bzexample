import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { X, Clock, Calendar, Users, CreditCard, Tag, Edit, Trash2, CheckCircle, XCircle, User, Phone, Mail, MapPin, Receipt, ArrowRight } from 'lucide-react';
import { Booking, Activity, Customer, Transaction } from '../../types';
import { useStore } from '../../store/useStore';

interface BookingDetailsModalProps {
  booking: Booking;
  onClose: () => void;
  onViewInPOS: (bookingId: string) => void;
}

export default function BookingDetailsModal({ booking, onClose, onViewInPOS }: BookingDetailsModalProps) {
  const { activities, customers, transactions } = useStore();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [bookingTransactions, setBookingTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'details' | 'customer' | 'payment'>('details');

  // Find the activity and customer for this booking
  useEffect(() => {
    const foundActivity = activities.find(a => a.id === booking.activityId);
    const foundCustomer = customers.find(c => c.id === booking.customerId);
    
    // Find transactions related to this booking
    const relatedTransactions = transactions.filter(t => t.bookingId === booking.id);
    
    setActivity(foundActivity || null);
    setCustomer(foundCustomer || null);
    setBookingTransactions(relatedTransactions);
    setIsLoading(false);
  }, [booking, activities, customers, transactions]);

  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success-500 text-white';
      case 'pending':
        return 'bg-warning-500 text-white';
      case 'in-progress':
        return 'bg-primary-500 text-white';
      case 'completed':
        return 'bg-gray-500 text-white';
      case 'cancelled':
        return 'bg-danger-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getPaymentStatusColor = (status: Booking['paymentStatus']) => {
    switch (status) {
      case 'paid':
        return 'text-success-500';
      case 'pending':
        return 'text-warning-500';
      case 'refunded':
        return 'text-danger-500';
      default:
        return 'text-gray-500';
    }
  };

  const handleViewInPOS = () => {
    onViewInPOS(booking.id);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-4xl mx-4 rounded-xl overflow-hidden shadow-hard animate-fade-in">
        <div className="p-4 flex justify-between items-center border-b border-gray-200">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-gray-800">Booking Details</h2>
            <div className={`px-2 py-0.5 rounded-md text-xs font-medium ${getStatusColor(booking.status)}`}>
              {booking.status}
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {isLoading ? (
          <div className="p-8 flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : (
          <>
            <div className="flex border-b border-gray-200">
              <button
                className={`px-4 py-3 font-medium text-sm ${
                  activeTab === 'details' 
                    ? 'text-primary-600 border-b-2 border-primary-500' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
                onClick={() => setActiveTab('details')}
              >
                Booking Details
              </button>
              <button
                className={`px-4 py-3 font-medium text-sm ${
                  activeTab === 'customer' 
                    ? 'text-primary-600 border-b-2 border-primary-500' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
                onClick={() => setActiveTab('customer')}
              >
                Customer Info
              </button>
              <button
                className={`px-4 py-3 font-medium text-sm ${
                  activeTab === 'payment' 
                    ? 'text-primary-600 border-b-2 border-primary-500' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
                onClick={() => setActiveTab('payment')}
              >
                Payment
              </button>
            </div>
            
            <div className="p-6">
              {activeTab === 'details' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-start gap-4 mb-6">
                      {activity && (
                        <img 
                          src="https://images.pexels.com/photos/4257698/pexels-photo-4257698.jpeg" 
                          alt={activity.name}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                      )}
                      <div>
                        <h3 className="text-lg font-medium text-gray-800">{activity?.name || 'Unknown Activity'}</h3>
                        <p className="text-sm text-gray-600">{activity?.type.replace('-', ' ') || 'Unknown Type'}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(booking.status)}`}>
                            {booking.status}
                          </span>
                          <span className={`text-sm ${getPaymentStatusColor(booking.paymentStatus)}`}>
                            {booking.paymentStatus}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Calendar className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="font-medium">Date</p>
                          <p className="text-sm">{format(new Date(booking.startTime), 'MMMM dd, yyyy')}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-gray-700">
                        <Clock className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="font-medium">Time</p>
                          <p className="text-sm">
                            {format(new Date(booking.startTime), 'h:mm a')} - {format(new Date(booking.endTime), 'h:mm a')}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-gray-700">
                        <Users className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="font-medium">Guests</p>
                          <p className="text-sm">{booking.guestCount} people</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-gray-700">
                        <MapPin className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="font-medium">Location</p>
                          <p className="text-sm">{activity?.location || 'Main Area'}</p>
                        </div>
                      </div>
                      
                      {booking.specialRequests && (
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <p className="font-medium text-gray-700 mb-1">Special Requests</p>
                          <p className="text-sm text-gray-600">{booking.specialRequests}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
                      <h3 className="font-medium text-gray-800 mb-3">Booking Status</h3>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${booking.status === 'confirmed' || booking.status === 'in-progress' || booking.status === 'completed' ? 'bg-success-500' : 'bg-gray-300'}`}>
                              <CheckCircle className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-sm font-medium text-gray-700">Confirmed</span>
                          </div>
                          <span className="text-xs text-gray-500">
                            {booking.status === 'confirmed' || booking.status === 'in-progress' || booking.status === 'completed' 
                              ? format(new Date(booking.startTime), 'MMM d, h:mm a') 
                              : '-'}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${booking.status === 'in-progress' || booking.status === 'completed' ? 'bg-primary-500' : 'bg-gray-300'}`}>
                              <CheckCircle className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-sm font-medium text-gray-700">Checked In</span>
                          </div>
                          <span className="text-xs text-gray-500">
                            {booking.checkedIn ? format(new Date(booking.checkedInAt || booking.startTime), 'MMM d, h:mm a') : '-'}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${booking.status === 'completed' ? 'bg-success-500' : 'bg-gray-300'}`}>
                              <CheckCircle className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-sm font-medium text-gray-700">Completed</span>
                          </div>
                          <span className="text-xs text-gray-500">
                            {booking.status === 'completed' ? format(new Date(booking.completedAt || booking.endTime), 'MMM d, h:mm a') : '-'}
                          </span>
                        </div>
                        
                        {booking.status === 'cancelled' && (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full flex items-center justify-center bg-danger-500">
                                <XCircle className="w-4 h-4 text-white" />
                              </div>
                              <span className="text-sm font-medium text-danger-600">Cancelled</span>
                            </div>
                            <span className="text-xs text-gray-500">
                              {booking.cancelledAt ? format(new Date(booking.cancelledAt), 'MMM d, h:mm a') : '-'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <h3 className="font-medium text-gray-800 mb-3">Payment Information</h3>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Amount</span>
                          <span className="text-sm font-medium text-gray-800">${booking.totalAmount.toFixed(2)}</span>
                        </div>
                        
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Status</span>
                          <span className={`text-sm font-medium ${getPaymentStatusColor(booking.paymentStatus)}`}>
                            {booking.paymentStatus}
                          </span>
                        </div>
                        
                        {booking.discountCode && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Discount</span>
                            <span className="text-sm font-medium text-gray-800">
                              {booking.discountCode} (${booking.discountAmount?.toFixed(2) || '0.00'})
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'customer' && customer && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-gray-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-800">{customer.name}</h3>
                        {customer.membershipLevel && (
                          <span className="badge badge-primary capitalize">{customer.membershipLevel} Member</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Phone className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="font-medium">Phone</p>
                          <p className="text-sm">{customer.phone}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-gray-700">
                        <Mail className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="font-medium">Email</p>
                          <p className="text-sm">{customer.email}</p>
                        </div>
                      </div>
                      
                      {customer.birthDate && (
                        <div className="flex items-center gap-2 text-gray-700">
                          <Calendar className="w-5 h-5 text-gray-500" />
                          <div>
                            <p className="font-medium">Birth Date</p>
                            <p className="text-sm">{customer.birthDate}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
                      <h3 className="font-medium text-gray-800 mb-3">Membership Details</h3>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Level</span>
                          <span className="text-sm font-medium text-gray-800 capitalize">{customer.membershipLevel || 'Standard'}</span>
                        </div>
                        
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Points</span>
                          <span className="text-sm font-medium text-gray-800">{customer.membershipPoints}</span>
                        </div>
                        
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Total Spent</span>
                          <span className="text-sm font-medium text-gray-800">${customer.totalSpent.toFixed(2)}</span>
                        </div>
                        
                        {customer.lastVisit && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Last Visit</span>
                            <span className="text-sm font-medium text-gray-800">
                              {format(new Date(customer.lastVisit), 'MMM d, yyyy')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {customer.preferences && (
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <h3 className="font-medium text-gray-800 mb-3">Preferences</h3>
                        
                        <div className="space-y-3">
                          {customer.preferences.favoriteActivities && (
                            <div>
                              <p className="text-sm text-gray-600 mb-1">Favorite Activities</p>
                              <div className="flex flex-wrap gap-1">
                                {customer.preferences.favoriteActivities.map(activity => (
                                  <span key={activity} className="badge badge-primary">{activity}</span>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {customer.preferences.dietaryRestrictions && (
                            <div>
                              <p className="text-sm text-gray-600 mb-1">Dietary Restrictions</p>
                              <div className="flex flex-wrap gap-1">
                                {customer.preferences.dietaryRestrictions.map(restriction => (
                                  <span key={restriction} className="badge badge-warning">{restriction}</span>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {customer.notes && (
                            <div>
                              <p className="text-sm text-gray-600 mb-1">Notes</p>
                              <p className="text-sm text-gray-700">{customer.notes}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {activeTab === 'payment' && (
                <div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-medium text-gray-800">Payment Summary</h3>
                      <span className={`text-sm font-medium ${getPaymentStatusColor(booking.paymentStatus)}`}>
                        {booking.paymentStatus}
                      </span>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Activity</span>
                        <span className="text-sm font-medium text-gray-800">${booking.totalAmount.toFixed(2)}</span>
                      </div>
                      
                      {booking.discountAmount && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Discount</span>
                          <span className="text-sm font-medium text-danger-600">-${booking.discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      
                      <div className="pt-2 border-t border-gray-200">
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-800">Total</span>
                          <span className="font-medium text-gray-800">${booking.totalAmount.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h3 className="font-medium text-gray-800 mb-3">Transactions</h3>
                    
                    {bookingTransactions.length > 0 ? (
                      <div className="space-y-3">
                        {bookingTransactions.map(transaction => (
                          <div key={transaction.id} className="bg-white p-3 rounded-lg border border-gray-200">
                            <div className="flex justify-between mb-2">
                              <span className="text-sm font-medium text-gray-800">
                                {format(new Date(transaction.timestamp), 'MMM d, yyyy h:mm a')}
                              </span>
                              <span className="text-sm font-medium text-gray-800">
                                ${transaction.total.toFixed(2)}
                              </span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">Receipt #{transaction.receiptNumber}</span>
                              <span className="text-gray-600 capitalize">{transaction.paymentMethod}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
                        <p className="text-gray-600">No transactions found</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={onClose}
                className="btn btn-outline"
              >
                Close
              </button>
              <button
                onClick={handleViewInPOS}
                className="btn btn-primary flex items-center gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                View in POS
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}