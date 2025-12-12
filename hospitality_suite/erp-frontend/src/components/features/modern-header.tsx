'use client';

import { useState } from 'react';
import { Bell, Search, X, HelpCircle, User } from 'lucide-react';

interface ModernHeaderProps {
  title: string;
  showSearch?: boolean;
}

export function ModernHeader({ title, showSearch = false }: ModernHeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const notifications = [
    { id: 1, title: 'New booking', message: 'Robert Wilson booked Bowling Lane 1', time: '5 minutes ago', read: false },
    { id: 2, title: 'Payment received', message: 'Payment of $45.99 received', time: '1 hour ago', read: false },
    { id: 3, title: 'System update', message: 'System will update tonight at 2 AM', time: '3 hours ago', read: true },
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 shadow-soft">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6 flex-1">
          <h1 className="text-2xl font-semibold text-gray-800">{title}</h1>
          
          {showSearch && (
            <div className="relative flex-1 max-w-xl">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          {/* Help Button */}
          <button 
            className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
            onClick={() => setShowHelp(!showHelp)}
          >
            <HelpCircle className="w-5 h-5 text-gray-500" />
            
            {showHelp && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-medium border border-gray-200 p-3 z-50 animate-fade-in">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-gray-800">Help & Resources</h3>
                  <button onClick={() => setShowHelp(false)}>
                    <X className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
                <div className="space-y-2">
                  <a href="#" className="block p-2 hover:bg-gray-50 rounded-lg text-sm text-gray-600">
                    User Guide
                  </a>
                  <a href="#" className="block p-2 hover:bg-gray-50 rounded-lg text-sm text-gray-600">
                    Video Tutorials
                  </a>
                  <a href="#" className="block p-2 hover:bg-gray-50 rounded-lg text-sm text-gray-600">
                    Contact Support
                  </a>
                  <a href="#" className="block p-2 hover:bg-gray-50 rounded-lg text-sm text-gray-600">
                    Keyboard Shortcuts
                  </a>
                </div>
              </div>
            )}
          </button>
          
          {/* Notifications Button */}
          <button 
            className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell className="w-5 h-5 text-gray-500" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center">
              {notifications.filter(n => !n.read).length}
            </span>
            
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-medium border border-gray-200 z-50 animate-fade-in">
                <div className="flex justify-between items-center p-3 border-b border-gray-100">
                  <h3 className="font-medium text-gray-800">Notifications</h3>
                  <button className="text-xs text-primary-600 hover:text-primary-700">
                    Mark all as read
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(notification => (
                    <div 
                      key={notification.id} 
                      className={`p-3 border-b border-gray-100 last:border-b-0 ${notification.read ? 'bg-white' : 'bg-primary-50'}`}
                    >
                      <div className="flex justify-between">
                        <h4 className="text-sm font-medium text-gray-800">{notification.title}</h4>
                        <span className="text-xs text-gray-500">{notification.time}</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2 border-t border-gray-100">
                  <button className="w-full text-center text-sm text-primary-600 hover:text-primary-700 p-1">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </button>
          
          {/* Divider */}
          <div className="h-8 w-px bg-gray-200 mx-1"></div>
          
          {/* User Menu */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-gray-800">John Smith</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

