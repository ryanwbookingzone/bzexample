"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Users,
  DoorOpen,
  BedDouble,
  ShoppingCart,
  ChefHat,
  Package,
  UserCircle,
  DollarSign,
  FileText,
  PartyPopper,
  Wrench,
  ShoppingBag,
  BarChart3,
  Settings,
  Smartphone,
  Sparkles,
  Film,
  Gamepad2,
  Calendar as CalendarView,
  Layers,
} from "lucide-react";

const menuSections = [
  {
    title: "PUBLIC",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/", external: false },
    ]
  },
  {
    title: "FRONT DESK",
    items: [
      { icon: DoorOpen, label: "Check-in", href: "/frontdesk", external: false },
      { icon: Users, label: "Guest Folios", href: "/guest-folios", external: false },
      { icon: BedDouble, label: "Room Status", href: "/housekeeping", external: false },
      { icon: Calendar, label: "Reservations", href: "/reservations", external: false },
    ]
  },
  {
    title: "HOSPITALITY",
    items: [
      { icon: Layers, label: "Unified Operations", href: "/unified-operations", external: false, badge: "NEW" },
      { icon: Sparkles, label: "Experience Builder", href: "/experience-builder", external: false, badge: "NEW" },
      { icon: Smartphone, label: "Consumer Portal", href: "/consumer-v3.html", external: false },
      { icon: PartyPopper, label: "Guest Experience", href: "/guest-experience", external: false, badge: "NEW" },
      { icon: CalendarView, label: "Unified Schedule", href: "/unified-schedule", external: false, badge: "NEW" },
      { icon: ShoppingCart, label: "Unified POS", href: "/unified-pos", external: false, badge: "NEW" },
      { icon: Calendar, label: "Bookings", href: "/bookings", external: false },
      { icon: CalendarView, label: "Calendar View", href: "/calendar", external: false },
      { icon: Calendar, label: "Reservations", href: "/reservations-hospitality", external: false },
      { icon: PartyPopper, label: "Events", href: "/events", external: false },
      { icon: UserCircle, label: "Customers", href: "/customers", external: false },
      { icon: Users, label: "Staff", href: "/staff", external: false },
      { icon: Wrench, label: "Maintenance", href: "/maintenance", external: false },
      { icon: BarChart3, label: "Analytics", href: "/analytics", external: false },
      { icon: FileText, label: "Reports", href: "/reports", external: false },
    ]
  },
  {
    title: "OPERATIONS",
    items: [
      { icon: ShoppingCart, label: "Point of Sale", href: "/pos", external: false },
      { icon: ChefHat, label: "Kitchen Display", href: "/kds", external: false },
      { icon: Package, label: "Inventory", href: "/inventory", external: false },
      { icon: DollarSign, label: "Finance", href: "/finance", external: false },
      { icon: ShoppingBag, label: "Purchasing", href: "/purchasing", external: false },
      { icon: UserCircle, label: "CRM & Guests", href: "/crm", external: false },
      { icon: Users, label: "HR & Employees", href: "/hr", external: false },
      { icon: Settings, label: "Settings", href: "/settings", external: false },
    ]
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
          Hospitality ERP
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-4">
        {menuSections.map((section) => (
          <div key={section.title} className="space-y-1">
            {/* Section Header */}
            <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {section.title}
            </div>
            
            {/* Section Items */}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              if (item.external) {
                return (
                  <button
                    key={item.href}
                    onClick={() => window.open(item.href, '_blank')}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-50 w-full text-left"
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors relative ${
                    isActive
                      ? "bg-purple-50 text-purple-700 font-medium"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto px-2 py-0.5 text-[10px] font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
            <Users className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500">General Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

