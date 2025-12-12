import React, { useState } from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  ShoppingCart,
  Settings,
  UserCircle,
  BarChart3,
  Clock,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Building2,
  HeartHandshake,
  CreditCard
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const [isCollapsed, setIsCollapsed] = useState(true); // Default to collapsed

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'pos', icon: ShoppingCart, label: 'Point of Sale' },
    { id: 'gamecard', icon: CreditCard, label: 'GameCards' },
    { id: 'bookings', icon: CalendarDays, label: 'Bookings' },
    { id: 'venuemap', icon: Building2, label: 'Venue Map' },
    { id: 'customers', icon: Users, label: 'Customers' },
    { id: 'staff', icon: UserCircle, label: 'Staff' },
    { id: 'reports', icon: BarChart3, label: 'Reports' },
    { id: 'schedule', icon: Clock, label: 'Schedule' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const bottomMenuItems = [
    { id: 'crm', icon: HeartHandshake, label: 'CRM' }
  ];

  return (
    <div 
      className={`${
        isCollapsed ? 'w-16' : 'w-56'
      } h-screen bg-white border-r border-gray-200 p-2 flex flex-col transition-all duration-300 relative group shadow-soft`}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-8 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center shadow-medium transform transition-transform hover:scale-110 z-10"
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      <div className={`flex items-center gap-3 mb-6 ${isCollapsed ? 'justify-center' : 'px-2'}`}>
        <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <LayoutDashboard className="w-5 h-5 text-white" />
        </div>
        {!isCollapsed && <span className="text-sm font-semibold text-gray-800">Stadium Resort</span>}
      </div>

      <nav className="flex-1">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  currentView === item.id
                    ? 'bg-primary-500 text-white shadow-soft'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                } ${isCollapsed ? 'justify-center' : ''}`}
                title={isCollapsed ? item.label : undefined}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${currentView === item.id ? 'text-white' : 'text-gray-500'}`} />
                {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-gray-200 pt-2">
        {/* Bottom Menu Items */}
        <ul className="space-y-1 mb-4">
          {bottomMenuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  currentView === item.id
                    ? 'bg-primary-500 text-white shadow-soft'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                } ${isCollapsed ? 'justify-center' : ''}`}
                title={isCollapsed ? item.label : undefined}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${currentView === item.id ? 'text-white' : 'text-gray-500'}`} />
                {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>

        <div className={`flex items-center gap-3 p-2 ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            <UserCircle className="w-5 h-5 text-gray-600" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900 truncate">John Smith</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          )}
        </div>
        
        {!isCollapsed && (
          <button className="mt-2 w-full flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            <LogOut className="w-4 h-4" />
            <span className="text-sm">Sign Out</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;