'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  DoorOpen,
  Utensils,
  Package,
  Briefcase,
  Wrench,
  ShoppingBag,
  Smartphone,
  DollarSign,
  TrendingUp,
  FileText,
  Film,
  Map,
  Warehouse,
  CreditCard,
  Globe,
  Award,
  Boxes,
  ClipboardCheck,
  Workflow,
  Palette,
  Shield,
  Database,
  Printer,
  Mail,
  Repeat,
  BookOpen,
  Target,
  Calendar
} from 'lucide-react';

export function ModernSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const pathname = usePathname();

  const menuItems = [
    // Core Dashboard
    { id: '/', icon: LayoutDashboard, label: 'Dashboard' },
    
    // === HOSPITALITY OPERATIONS ===
    { id: '/pos', icon: ShoppingCart, label: 'Point of Sale' },
    { id: '/reservations', icon: CalendarDays, label: 'Reservations' },
    { id: '/frontdesk', icon: DoorOpen, label: 'Front Desk' },
    { id: '/kds', icon: Utensils, label: 'Kitchen Display' },
    { id: '/housekeeping', icon: Building2, label: 'Housekeeping' },
    { id: '/cinema', icon: Film, label: 'Movie Theater' },
    { id: '/venue-map', icon: Map, label: 'Venue Map' },
    
    // === ACCOUNTING & FINANCE ===
    { id: '/accounts', icon: DollarSign, label: 'Accounts' },
    { id: '/selling', icon: TrendingUp, label: 'Selling' },
    { id: '/buying', icon: ShoppingBag, label: 'Buying' },
    { id: '/stock', icon: Package, label: 'Stock' },
    { id: '/assets', icon: Warehouse, label: 'Assets' },
    
    // === HUMAN RESOURCES ===
    { id: '/hr', icon: Users, label: 'Human Resources' },
    { id: '/payroll', icon: CreditCard, label: 'Payroll' },
    { id: '/attendance', icon: Clock, label: 'Attendance' },
    { id: '/leave', icon: Calendar, label: 'Leave Management' },
    
    // === CRM & SALES ===
    { id: '/crm', icon: HeartHandshake, label: 'CRM' },
    { id: '/leads', icon: Target, label: 'Leads' },
    
    // === PROJECTS & SUPPORT ===
    { id: '/projects', icon: Briefcase, label: 'Projects' },
    { id: '/support', icon: HeartHandshake, label: 'Support Tickets' },
    { id: '/tasks', icon: ClipboardCheck, label: 'Tasks' },
    
    // === MANUFACTURING ===
    { id: '/manufacturing', icon: Wrench, label: 'Manufacturing' },
    { id: '/bom', icon: Boxes, label: 'Bill of Materials' },
    { id: '/production', icon: Repeat, label: 'Production Planning' },
    
    // === QUALITY ===
    { id: '/quality', icon: Award, label: 'Quality Management' },
    
    // === WEBSITE & E-COMMERCE ===
    { id: '/website', icon: Globe, label: 'Website' },
    { id: '/e-commerce', icon: ShoppingCart, label: 'E-Commerce' },
    
    // === REPORTS & ANALYTICS ===
    { id: '/reports', icon: BarChart3, label: 'Reports' },
    { id: '/analytics', icon: BarChart3, label: 'Analytics' },
    
    // === TOOLS & CUSTOMIZATION ===
    { id: '/customize', icon: Palette, label: 'Customize' },
    { id: '/integrations', icon: Workflow, label: 'Integrations' },
    { id: '/print-designer', icon: Printer, label: 'Print Designer' },
    { id: '/email', icon: Mail, label: 'Email' },
    
    // === ADMINISTRATION ===
    { id: '/users', icon: Shield, label: 'Users & Permissions' },
    { id: '/setup', icon: Settings, label: 'Setup' },
    { id: '/settings', icon: Settings, label: 'Settings' },
    { id: '/data', icon: Database, label: 'Data Import/Export' },
  ];

  const bottomMenuItems = [
    { id: '/consumer', icon: Smartphone, label: 'Consumer Portal', external: true }
  ];

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <div 
      className={`${
        isCollapsed ? 'w-16' : 'w-56'
      } h-screen bg-white border-r border-gray-200 p-2 flex flex-col transition-all duration-300 relative group shadow-soft`}
    >
      {/* Collapse/Expand Button */}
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

      {/* Logo */}
      <div className={`flex items-center gap-3 mb-6 ${isCollapsed ? 'justify-center' : 'px-2'}`}>
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <LayoutDashboard className="w-5 h-5 text-white" />
        </div>
        {!isCollapsed && <span className="text-sm font-semibold text-gray-800">Stadium Resort</span>}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-hide">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.id}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  isActive(item.id)
                    ? 'bg-primary-500 text-white shadow-soft'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                } ${isCollapsed ? 'justify-center' : ''}`}
                title={isCollapsed ? item.label : undefined}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive(item.id) ? 'text-white' : 'text-gray-500'}`} />
                {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 pt-2">
        {/* Bottom Menu Items */}
        <ul className="space-y-1 mb-4">
          {bottomMenuItems.map((item) => (
            <li key={item.id}>
              {item.external ? (
                <a
                  href="consumer-modern.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900 ${isCollapsed ? 'justify-center' : ''}`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0 text-gray-500" />
                  {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                </a>
              ) : (
                <Link
                  href={item.id}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                    isActive(item.id)
                      ? 'bg-primary-500 text-white shadow-soft'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive(item.id) ? 'text-white' : 'text-gray-500'}`} />
                  {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* User Profile */}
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
}

