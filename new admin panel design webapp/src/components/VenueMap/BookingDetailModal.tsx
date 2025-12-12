import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { 
  X, Clock, Calendar, Users, CreditCard, Tag, Edit, Trash2, CheckCircle, 
  XCircle, User, Phone, Mail, MapPin, Receipt, ArrowRight, MessageSquare,
  MoreHorizontal, Info, AlertCircle, Send, Plus
} from 'lucide-react';
import { useStore } from '../../store/useStore';

interface BookingDetailModalProps {
  bookingId: string;
  onClose: () => void;
  onEditOrder: (bookingId: string) => void;
}

export default function BookingDetailModal({ bookingId, onClose, onEditOrder }: BookingDetailModalProps) {
  const { bookings, activities, customers } = useStore();
  const [booking, setBooking] = useState<any | null>(null);
  const [activity, setActivity] = useState<any | null>(null);
  const [customer, setCustomer] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'details' | 'customer' | 'payment' | 'communication'>('details');
  const [newMessage, setNewMessage] = useState('');
  const [emailTemplate, setEmailTemplate] = useState('reminder');

  // Sample communication history
  const [messages, setMessages] = useState([
    {
      id: '1',
      type: 'email',
      direction: 'outgoing',
      sender: 'Stadium Resort',
      recipient: 'customer@example.com',
      subject: 'Booking Confirmation',
      content: 'Thank you for your booking at Stadium Resort. Your reservation for Bowling Lane 1 on June 15, 2025 at 2:00 PM has been confirmed. We look forward to seeing you!',
      timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
      read: true
    },
    {
      id: '2',
      type: 'sms',
      direction: 'outgoing',
      sender: 'Stadium Resort',
      recipient: '+15551234567',
      content: 'Your booking reminder: You have a reservation at Stadium Resort tomorrow at 2:00 PM. Reply Y to confirm.',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      read: true
    },
    {
      id: '3',
      type: 'sms',
      direction: 'incoming',
      sender: 'Customer',
      recipient: 'Stadium Resort',
      content: 'Y',
      timestamp: new Date(Date.now() - 86400000 + 3600000).toISOString(),
      read: true
    },
    {
      id: '4',
      type: 'chat',
      direction: 'incoming',
      sender: 'Customer',
      recipient: 'Stadium Resort',
      content: 'Hi, I was wondering if I could add 2 more people to my reservation tomorrow?',
      timestamp: new Date(Date.now() - 43200000).toISOString(),
      read: true
    },
    {
      id: '5',
      type: 'chat',
      direction: 'outgoing',
      sender: 'Stadium Resort',
      recipient: 'Customer',
      content: 'Hello! Yes, we can accommodate 2 more people for your reservation. I have updated your booking. See you tomorrow!',
      timestamp: new Date(Date.now() - 43200000 + 900000).toISOString(),
      read: true
    }
  ]);

  // Email templates
  const emailTemplates = [
    { id: 'reminder', name: 'Booking Reminder', subject: 'Reminder: Your Upcoming Booking' },
    { id: 'confirmation', name: 'Booking Confirmation', subject: 'Your Booking is Confirmed' },
    { id: 'cancellation', name: 'Cancellation Notice', subject: 'Your Booking has been Cancelled' },
    { id: 'feedback', name: 'Feedback Request', subject: 'How was your experience?' },
    { id: 'promotion', name: 'Special Offer', subject: 'Special Offer for Your Next Visit' }
  ];

  // Find the booking and related data
  useEffect(() => {
    const foundBooking = bookings.find(b => b.id === bookingId);
    
    if (foundBooking) {
      setBooking(foundBooking);
      
      const foundActivity = activities.find(a => a.id === foundBooking.activityId);
      const foundCustomer = customers.find(c => c.id === foundBooking.customerId);
      
      setActivity(foundActivity || null);
      setCustomer(foundCustomer || null);
    }
    
    setIsLoading(false);
  }, [bookingId, bookings, activities, customers]);

  const getStatusColor = (status: string) => {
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

  const getPaymentStatusColor = (status: string) => {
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

  const handleEditOrder = () => {
    onEditOrder(bookingId);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const newMsg = {
      id: (messages.length + 1).toString(),
      type: 'chat',
      direction: 'outgoing',
      sender: 'Stadium Resort',
      recipient: 'Customer',
      content: newMessage,
      timestamp: new Date().toISOString(),
      read: true
    };
    
    setMessages([...messages, newMsg]);
    setNewMessage('');
  };

  const handleSendEmail = () => {
    const template = emailTemplates.find(t => t.id === emailTemplate);
    
    const newEmail = {
      id: (messages.length + 1).toString(),
      type: 'email',
      direction: 'outgoing',
      sender: 'Stadium Resort',
      recipient: customer?.email || 'customer@example.com',
      subject: template?.subject || 'Regarding your booking',
      content: `Dear ${customer?.name || 'Customer'},\n\nThis is a ${template?.name.toLowerCase() || 'message'} regarding your booking at Stadium Resort.\n\nThank you for choosing Stadium Resort!\n\nBest regards,\nStadium Resort Team`,
      timestamp: new Date().toISOString(),
      read: true
    };
    
    setMessages([...messages, newEmail]);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-xl shadow-hard animate-pulse">
          <div className="w-12 h-12 rounded-full bg-gray-200 mx-auto mb-4"></div>
          <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto mb-3"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-xl shadow-hard">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-danger-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Booking Not Found</h3>
            <p className="text-gray-600 mb-6">The booking you're looking for could not be found.</p>
            <button
              onClick={onClose}
              className="btn btn-primary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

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
          <button
            className={`px-4 py-3 font-medium text-sm flex items-center gap-1 ${
              activeTab === 'communication' 
                ? 'text-primary-600 border-b-2 border-primary-500' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
            onClick={() => setActiveTab('communication')}
          >
            Communication
            <div className="w-2 h-2 rounded-full bg-primary-500"></div>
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

                {/* Recent Communication */}
                <div className="mt-6 p-3 bg-primary-50 border border-primary-100 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium text-gray-800 flex items-center gap-1">
                      <MessageSquare className="w-4 h-4 text-primary-500" />
                      Recent Communication
                    </h4>
                    <button 
                      onClick={() => setActiveTab('communication')}
                      className="text-xs text-primary-600 hover:text-primary-700"
                    >
                      View All
                    </button>
                  </div>
                  
                  {messages.length > 0 ? (
                    <div className="text-sm text-gray-600">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-1">
                          <span className="font-medium">{messages[messages.length - 1].sender}</span>
                          <span className="text-xs text-gray-500">
                            ({format(new Date(messages[messages.length - 1].timestamp), 'MMM d, h:mm a')})
                          </span>
                        </div>
                        <span className="text-xs px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 capitalize">
                          {messages[messages.length - 1].type}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2">
                        {messages[messages.length - 1].content}
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No recent communications</p>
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

                {/* Customer Quick Info */}
                {customer && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-medium text-gray-800 flex items-center gap-1">
                        <User className="w-4 h-4 text-primary-500" />
                        Customer
                      </h4>
                      <button 
                        onClick={() => setActiveTab('customer')}
                        className="text-xs text-primary-600 hover:text-primary-700"
                      >
                        View Details
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-500" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{customer.name}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span className="capitalize">{customer.membershipLevel || 'standard'}</span>
                          <span>•</span>
                          <span>{customer.membershipPoints} points</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-3">
                      <button className="flex-1 text-xs py-1.5 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors">
                        <Mail className="w-3 h-3 inline mr-1" />
                        Email
                      </button>
                      <button className="flex-1 text-xs py-1.5 rounded-lg bg-success-50 text-success-600 hover:bg-success-100 transition-colors">
                        <Phone className="w-3 h-3 inline mr-1" />
                        Call
                      </button>
                      <button className="flex-1 text-xs py-1.5 rounded-lg bg-warning-50 text-warning-600 hover:bg-warning-100 transition-colors">
                        <MessageSquare className="w-3 h-3 inline mr-1" />
                        Message
                      </button>
                    </div>
                  </div>
                )}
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

                {/* Communication Quick Actions */}
                <div className="mt-6 p-4 bg-primary-50 border border-primary-100 rounded-lg">
                  <h4 className="font-medium text-gray-800 mb-3 flex items-center gap-1">
                    <MessageSquare className="w-4 h-4 text-primary-500" />
                    Communication
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setActiveTab('communication')}
                      className="p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all text-left"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Mail className="w-4 h-4 text-primary-500" />
                        <span className="font-medium text-gray-800">Send Email</span>
                      </div>
                      <p className="text-xs text-gray-500">Send booking confirmation, reminders, or custom messages</p>
                    </button>
                    
                    <button 
                      onClick={() => setActiveTab('communication')}
                      className="p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all text-left"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <MessageSquare className="w-4 h-4 text-primary-500" />
                        <span className="font-medium text-gray-800">Send Message</span>
                      </div>
                      <p className="text-xs text-gray-500">Send SMS or chat messages directly to the customer</p>
                    </button>
                    
                    <button className="p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <Phone className="w-4 h-4 text-primary-500" />
                        <span className="font-medium text-gray-800">Call Customer</span>
                      </div>
                      <p className="text-xs text-gray-500">Initiate a phone call with the customer</p>
                    </button>
                    
                    <button 
                      onClick={() => setActiveTab('communication')}
                      className="p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all text-left"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-primary-500" />
                        <span className="font-medium text-gray-800">View History</span>
                      </div>
                      <p className="text-xs text-gray-500">View all past communications with this customer</p>
                    </button>
                  </div>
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

                {/* Visit History */}
                <div className="mt-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="font-medium text-gray-800 mb-3">Visit History</h3>
                  
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="bg-white p-3 rounded-lg border border-gray-200">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-800">
                            {format(new Date(Date.now() - (i + 1) * 30 * 24 * 60 * 60 * 1000), 'MMM d, yyyy')}
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-success-100 text-success-700">
                            Completed
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">
                          {['Bowling Lane 3', 'Axe Throwing Bay 2', 'Arcade Package'][i]}
                        </p>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Party of {[4, 2, 6][i]}</span>
                          <span>${[45.99, 35.50, 75.00][i].toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                    
                    <button className="w-full text-center text-xs text-primary-600 hover:text-primary-700 py-1">
                      View All History
                    </button>
                  </div>
                </div>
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
                
                <div className="space-y-3">
                  <div className="bg-white p-3 rounded-lg border border-gray-200">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-800">
                        {format(new Date(booking.startTime), 'MMM d, yyyy h:mm a')}
                      </span>
                      <span className="text-sm font-medium text-gray-800">
                        ${booking.totalAmount.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Receipt #12345</span>
                      <span className="text-gray-600 capitalize">credit card</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
                <h3 className="font-medium text-gray-800 mb-3">Payment Actions</h3>
                
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <Receipt className="w-4 h-4 text-primary-500" />
                      <span className="font-medium text-gray-800">Send Receipt</span>
                    </div>
                    <p className="text-xs text-gray-500">Email a copy of the receipt to the customer</p>
                  </button>
                  
                  <button className="p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <CreditCard className="w-4 h-4 text-primary-500" />
                      <span className="font-medium text-gray-800">Process Payment</span>
                    </div>
                    <p className="text-xs text-gray-500">Collect payment for this booking</p>
                  </button>
                  
                  <button className="p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <ArrowRight className="w-4 h-4 text-primary-500" />
                      <span className="font-medium text-gray-800">Refund</span>
                    </div>
                    <p className="text-xs text-gray-500">Process a refund for this booking</p>
                  </button>
                  
                  <button className="p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <Tag className="w-4 h-4 text-primary-500" />
                      <span className="font-medium text-gray-800">Apply Discount</span>
                    </div>
                    <p className="text-xs text-gray-500">Add a discount to this booking</p>
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'communication' && (
            <div>
              {/* Communication Tabs */}
              <div className="flex border-b border-gray-200 mb-4">
                <button className="px-4 py-2 text-sm font-medium text-primary-600 border-b-2 border-primary-500">
                  All Messages
                </button>
                <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
                  Email
                </button>
                <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
                  SMS
                </button>
                <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
                  Chat
                </button>
              </div>
              
              {/* Message Composer */}
              <div className="mb-6">
                <div className="flex gap-3 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare className="w-4 h-4 text-primary-500" />
                      <h4 className="font-medium text-gray-800">Send Message</h4>
                    </div>
                    <div className="relative">
                      <textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message here..."
                        className="w-full border border-gray-300 rounded-lg p-3 pr-12 h-24 resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      ></textarea>
                      <button 
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="absolute bottom-3 right-3 p-2 rounded-full bg-primary-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="w-64">
                    <div className="flex items-center gap-2 mb-2">
                      <Mail className="w-4 h-4 text-primary-500" />
                      <h4 className="font-medium text-gray-800">Email Template</h4>
                    </div>
                    <div className="space-y-2">
                      <select
                        value={emailTemplate}
                        onChange={(e) => setEmailTemplate(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        {emailTemplates.map(template => (
                          <option key={template.id} value={template.id}>{template.name}</option>
                        ))}
                      </select>
                      <button 
                        onClick={handleSendEmail}
                        className="w-full py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                      >
                        Send Email
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Message History */}
              <div className="bg-gray-50 rounded-lg border border-gray-200 mb-6">
                <div className="p-3 border-b border-gray-200 flex justify-between items-center">
                  <h4 className="font-medium text-gray-800">Communication History</h4>
                  <div className="flex items-center gap-2">
                    <button className="text-xs text-gray-600 hover:text-gray-800">
                      Filter
                    </button>
                    <button className="text-xs text-primary-600 hover:text-primary-700">
                      Refresh
                    </button>
                  </div>
                </div>
                
                <div className="max-h-[400px] overflow-y-auto p-3">
                  {messages.map((message) => (
                    <div 
                      key={message.id} 
                      className={`p-3 border-b border-gray-100 last:border-b-0 ${
                        message.direction === 'incoming' ? 'bg-white' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          {message.type === 'email' ? (
                            <Mail className={`w-4 h-4 ${message.direction === 'outgoing' ? 'text-primary-500' : 'text-gray-500'}`} />
                          ) : message.type === 'sms' ? (
                            <Phone className={`w-4 h-4 ${message.direction === 'outgoing' ? 'text-primary-500' : 'text-gray-500'}`} />
                          ) : message.type === 'chat' ? (
                            <MessageSquare className={`w-4 h-4 ${message.direction === 'outgoing' ? 'text-primary-500' : 'text-gray-500'}`} />
                          ) : (
                            <Phone className={`w-4 h-4 ${message.direction === 'outgoing' ? 'text-primary-500' : 'text-gray-500'}`} />
                          )}
                          <span className="font-medium text-gray-800">
                            {message.direction === 'outgoing' ? message.sender : message.sender}
                          </span>
                          <span className="text-xs text-gray-500">
                            {format(new Date(message.timestamp), 'MMM d, yyyy h:mm a')}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 capitalize">
                            {message.type}
                          </span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      {message.type === 'email' && (
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">
                            Subject: {message.subject}
                          </p>
                          <p className="text-sm text-gray-600 whitespace-pre-line">
                            {message.content.length > 150 
                              ? `${message.content.substring(0, 150)}...` 
                              : message.content}
                          </p>
                        </div>
                      )}
                      
                      {message.type !== 'email' && (
                        <p className="text-sm text-gray-600">
                          {message.content.length > 150 
                            ? `${message.content.substring(0, 150)}...` 
                            : message.content}
                        </p>
                      )}
                      
                      <div className="flex gap-2 mt-2">
                        {message.direction === 'incoming' && (
                          <button className="text-xs text-primary-600 hover:text-primary-700">
                            Reply
                          </button>
                        )}
                        <button className="text-xs text-gray-600 hover:text-gray-800">
                          View Full Message
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Quick Actions */}
              <div className="mt-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                  <Info className="w-4 h-4 text-primary-500" />
                  Communication Tips
                </h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-warning-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600">
                      Always respond to customer inquiries within 2 hours during business hours.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-warning-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600">
                      Send booking reminders 24 hours before scheduled time.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-warning-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600">
                      Follow up after visits to request feedback and offer return discounts.
                    </p>
                  </div>
                </div>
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
            onClick={() => handleEditOrder(bookingId)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit Order
          </button>
        </div>
      </div>
    </div>
  );
}