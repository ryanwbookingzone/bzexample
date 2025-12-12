'use client';

import { useState } from 'react';
// import { useSession } from 'next-auth/react'; // ⚠️ AUTH DISABLED
import { User, Mail, Phone, Lock, Bell, Shield, History, Save, Upload } from 'lucide-react';
import { Button, Input, Card, Badge } from '@/shared/components/ui';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  // const { data: session } = useSession(); // ⚠️ AUTH DISABLED
  // Mock session for display purposes when auth is disabled
  const session = {
    user: {
      name: 'Guest User',
      email: 'guest@example.com',
      role: 'Staff',
      image: null,
    },
  };
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'activity', label: 'Activity Log', icon: History },
  ];

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success('Profile updated successfully!');
    setIsLoading(false);
  };

  const recentActivity = [
    { action: 'Created booking #12345', time: '2 hours ago', icon: '📅' },
    { action: 'Updated customer Alice Johnson', time: '5 hours ago', icon: '👤' },
    { action: 'Exported bookings report', time: '1 day ago', icon: '📊' },
    { action: 'Checked in customer Bob Smith', time: '2 days ago', icon: '✅' },
    { action: 'Added new staff member', time: '3 days ago', icon: '👥' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-1">Manage your personal information and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Card>
              <div className="p-6">
                {/* Profile Picture */}
                <div className="text-center mb-6">
                  <div className="relative inline-block">
                    <div className="h-24 w-24 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-3xl font-bold mx-auto">
                      {session?.user?.name?.charAt(0) || 'U'}
                    </div>
                    <button className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg border border-gray-200 hover:bg-gray-50">
                      <Upload className="h-4 w-4 text-gray-600" />
                    </button>
                  </div>
                  <h3 className="mt-4 font-semibold text-gray-900">
                    {session?.user?.name || 'User Name'}
                  </h3>
                  <p className="text-sm text-gray-600">{session?.user?.email}</p>
                  <Badge variant="success" className="mt-2">
                    {session?.user?.role || 'Staff'}
                  </Badge>
                </div>

                {/* Tabs */}
                <nav className="space-y-1">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`
                          w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                          ${activeTab === tab.id
                            ? 'bg-primary-50 text-primary-700'
                            : 'text-gray-700 hover:bg-gray-100'
                          }
                        `}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </Card>
          </div>

          {/* Content */}
          <div className="lg:col-span-9">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <Card>
                <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Personal Information</h2>
                    <Button
                      variant="primary"
                      onClick={handleSave}
                      isLoading={isLoading}
                      leftIcon={<Save className="h-4 w-4" />}
                    >
                      Save Changes
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      defaultValue="John"
                      leftIcon={<User className="h-4 w-4" />}
                    />
                    <Input
                      label="Last Name"
                      defaultValue="Doe"
                      leftIcon={<User className="h-4 w-4" />}
                    />
                  </div>

                  <Input
                    label="Email Address"
                    type="email"
                    defaultValue={session?.user?.email || 'john.doe@example.com'}
                    leftIcon={<Mail className="h-4 w-4" />}
                    helperText="Your email address for notifications and login"
                  />

                  <Input
                    label="Phone Number"
                    type="tel"
                    defaultValue="(555) 123-4567"
                    leftIcon={<Phone className="h-4 w-4" />}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Job Title"
                      defaultValue="Manager"
                    />
                    <Input
                      label="Department"
                      defaultValue="Operations"
                    />
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-4">Preferences</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="email-notifications"
                          defaultChecked
                          className="rounded"
                        />
                        <label htmlFor="email-notifications" className="text-sm text-gray-700">
                          Receive email notifications
                        </label>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="sms-notifications"
                          className="rounded"
                        />
                        <label htmlFor="sms-notifications" className="text-sm text-gray-700">
                          Receive SMS notifications
                        </label>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="marketing-emails"
                          defaultChecked
                          className="rounded"
                        />
                        <label htmlFor="marketing-emails" className="text-sm text-gray-700">
                          Receive marketing emails
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <Card>
                <div className="p-6 space-y-6">
                  <h2 className="text-lg font-semibold">Security Settings</h2>

                  <div className="space-y-4">
                    <Input
                      label="Current Password"
                      type="password"
                      placeholder="Enter current password"
                      leftIcon={<Lock className="h-4 w-4" />}
                    />
                    
                    <Input
                      label="New Password"
                      type="password"
                      placeholder="Enter new password"
                      leftIcon={<Lock className="h-4 w-4" />}
                      helperText="Minimum 8 characters, include numbers and symbols"
                    />
                    
                    <Input
                      label="Confirm New Password"
                      type="password"
                      placeholder="Re-enter new password"
                      leftIcon={<Lock className="h-4 w-4" />}
                    />

                    <Button variant="primary">
                      Change Password
                    </Button>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-4">Two-Factor Authentication</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Add an extra layer of security to your account
                    </p>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">2FA Status</div>
                        <div className="text-sm text-gray-600">Not enabled</div>
                      </div>
                      <Button variant="outline">
                        Enable 2FA
                      </Button>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-4">Active Sessions</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium">Windows - Chrome</div>
                          <div className="text-sm text-gray-600">Last active: Just now</div>
                          <div className="text-xs text-gray-500 mt-1">IP: 192.168.1.100</div>
                        </div>
                        <Badge variant="success">Current</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium">iPhone - Safari</div>
                          <div className="text-sm text-gray-600">Last active: 2 hours ago</div>
                          <div className="text-xs text-gray-500 mt-1">IP: 192.168.1.105</div>
                        </div>
                        <Button variant="danger" size="sm">
                          Revoke
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <Card>
                <div className="p-6 space-y-6">
                  <h2 className="text-lg font-semibold">Notification Preferences</h2>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-medium mb-3">Email Notifications</h3>
                      <div className="space-y-2">
                        {[
                          { id: 'new-booking', label: 'New bookings', desc: 'When a customer creates a new booking' },
                          { id: 'booking-changes', label: 'Booking changes', desc: 'When bookings are modified or cancelled' },
                          { id: 'customer-messages', label: 'Customer messages', desc: 'When customers send messages or feedback' },
                          { id: 'daily-summary', label: 'Daily summary', desc: 'Daily report of bookings and revenue' },
                          { id: 'weekly-report', label: 'Weekly report', desc: 'Weekly analytics and performance report' },
                        ].map((item) => (
                          <div key={item.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg">
                            <input
                              type="checkbox"
                              id={item.id}
                              defaultChecked={['new-booking', 'booking-changes', 'daily-summary'].includes(item.id)}
                              className="rounded mt-1"
                            />
                            <label htmlFor={item.id} className="flex-1 cursor-pointer">
                              <div className="font-medium text-sm">{item.label}</div>
                              <div className="text-xs text-gray-600">{item.desc}</div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t">
                      <h3 className="font-medium mb-3">Push Notifications</h3>
                      <div className="space-y-2">
                        {[
                          { id: 'push-booking', label: 'Booking alerts', desc: 'Real-time booking notifications' },
                          { id: 'push-check-in', label: 'Check-in alerts', desc: 'When customers check in' },
                          { id: 'push-urgent', label: 'Urgent alerts', desc: 'Critical system notifications' },
                        ].map((item) => (
                          <div key={item.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg">
                            <input
                              type="checkbox"
                              id={item.id}
                              defaultChecked
                              className="rounded mt-1"
                            />
                            <label htmlFor={item.id} className="flex-1 cursor-pointer">
                              <div className="font-medium text-sm">{item.label}</div>
                              <div className="text-xs text-gray-600">{item.desc}</div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <Button variant="primary" onClick={handleSave} isLoading={isLoading}>
                      Save Preferences
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {/* Activity Log Tab */}
            {activeTab === 'activity' && (
              <Card>
                <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Recent Activity</h2>
                    <Button variant="outline" size="sm">
                      Export Log
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {recentActivity.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="text-2xl">{item.icon}</div>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{item.action}</div>
                          <div className="text-xs text-gray-600 mt-1">{item.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-center pt-4">
                    <Button variant="outline">
                      Load More
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

