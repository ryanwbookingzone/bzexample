"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/shared/lib/cn";
import {
  LayoutDashboard,
  Calendar,
  Building2,
  Settings,
  Package,
  Tag,
  Users,
  BarChart3,
  Plug,
  DollarSign,
  ChevronDown,
  ChevronRight,
  ShoppingCart,
  FileText,
  BoxIcon,
  Landmark,
  Factory,
  Shield,
  FolderKanban,
  Headphones,
  Globe,
  UserCircle,
  Wrench,
  Film,
  Armchair,
  ChefHat,
  Clock,
  Gift,
  Star,
  Percent,
  MapPin,
  Map,
  Plane,
  UserCheck,
  Store,
  Home,
  Sparkles,
  MessageSquare,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { UserMenu } from "./user-menu";

interface MenuSection {
  label: string;
  items: MenuItem[];
}

interface MenuItem {
  icon: any;
  label: string;
  href: string;
  badge?: string;
  isNew?: boolean;
}

const menuSections: MenuSection[] = [
  {
    label: "PUBLIC",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    ],
  },
  {
    label: "HOSPITALITY",
    items: [
      { icon: LayoutDashboard, label: "Unified Schedule", href: "/unified-schedule", isNew: true },
      { icon: ShoppingCart, label: "Unified POS", href: "/unified-pos", isNew: true },
      { icon: Calendar, label: "Bookings", href: "/bookings" },
      { icon: Calendar, label: "Multi-Venue Booking", href: "/bookings/new-multi", isNew: true },
      { icon: FileText, label: "Waivers", href: "/bookings/waivers", isNew: true },
      { icon: UserCheck, label: "Check-in", href: "/bookings/checkin", isNew: true },
      { icon: Calendar, label: "Reservations", href: "/reservations", isNew: true },
      { icon: Calendar, label: "Events", href: "/events" },
      { icon: Users, label: "Customers", href: "/customers" },
      { icon: Users, label: "Staff", href: "/staff" },
      { icon: Wrench, label: "Maintenance", href: "/maintenance" },
      { icon: BarChart3, label: "Analytics", href: "/analytics" },
      { icon: FileText, label: "Reports", href: "/reports" },
      { icon: Headphones, label: "Waitlist", href: "/waitlist" },
      { icon: Building2, label: "Multi-Venue", href: "/multi-venue" },
      { icon: Tag, label: "Rewards", href: "/rewards" },
      { icon: Home, label: "Front Desk", href: "/frontdesk", isNew: true },
    ],
  },
  {
    label: "CINEMA",
    items: [
      { icon: Film, label: "Movies", href: "/cinema", isNew: true },
      { icon: Armchair, label: "Seat Selection", href: "/cinema/seat-selection", isNew: true },
    ],
  },
  {
    label: "KITCHEN",
    items: [
      { icon: ChefHat, label: "Kitchen Display (KDS)", href: "/kds", isNew: true },
      { icon: Clock, label: "Order Management", href: "/kitchen/display", isNew: true },
    ],
  },
  {
    label: "PROMOTIONS",
    items: [
      { icon: Tag, label: "Promo Codes", href: "/promotions/codes", isNew: true },
      { icon: Gift, label: "Gift Cards", href: "/promotions/giftcards", isNew: true },
      { icon: Star, label: "Memberships", href: "/promotions/memberships", isNew: true },
      { icon: Percent, label: "Item Deals", href: "/promotions/item-deals", isNew: true },
      { icon: Tag, label: "Tag Deals", href: "/promotions/tag-deals", isNew: true },
      { icon: Tag, label: "Tags", href: "/promotions/tags", isNew: true },
    ],
  },
  {
    label: "PRODUCTS",
    items: [
      { icon: Package, label: "Addons", href: "/products/addons", isNew: true },
      { icon: ShoppingBag, label: "Food Items", href: "/products/food", isNew: true },
    ],
  },
  {
    label: "SERVICES",
    items: [
      { icon: Tag, label: "Service Categories", href: "/services/categories", isNew: true },
      { icon: Settings, label: "Service Config", href: "/services/config", isNew: true },
      { icon: Package, label: "Service Items", href: "/services/items", isNew: true },
    ],
  },
  {
    label: "SETUP",
    items: [
      { icon: Building2, label: "Business Setup", href: "/setup/business", isNew: true },
      { icon: Store, label: "Outlets", href: "/setup/outlets", isNew: true },
      { icon: MapPin, label: "Venues", href: "/setup/venues", isNew: true },
      { icon: Map, label: "Venue Map", href: "/venue-map", isNew: true },
    ],
  },
  {
    label: "HR & PAYROLL",
    items: [
      { icon: Users, label: "Employees", href: "/hr", isNew: true },
      { icon: UserCheck, label: "Attendance", href: "/attendance", isNew: true },
      { icon: Plane, label: "Leave", href: "/leave", isNew: true },
      { icon: DollarSign, label: "Payroll", href: "/payroll", isNew: true },
    ],
  },
  {
    label: "HOTEL",
    items: [
      { icon: Home, label: "Housekeeping", href: "/housekeeping", isNew: true },
      { icon: Calendar, label: "Reservations", href: "/reservations", isNew: true },
    ],
  },
  {
    label: "E-COMMERCE",
    items: [
      { icon: ShoppingCart, label: "Online Store", href: "/e-commerce", isNew: true },
    ],
  },
  {
    label: "ACCOUNTING",
    items: [
      { icon: Landmark, label: "Chart of Accounts", href: "/accounts/chart-of-accounts" },
      { icon: FileText, label: "Journal Entry", href: "/accounts/journal-entries" },
      { icon: DollarSign, label: "Finance", href: "/finance" },
      { icon: DollarSign, label: "Transactions", href: "/finance/transactions" },
      { icon: TrendingUp, label: "Adjustments", href: "/finance/adjustments" },
    ],
  },
  {
    label: "SELLING",
    items: [
      { icon: ShoppingCart, label: "Sales", href: "/selling" },
      { icon: Users, label: "Customers", href: "/selling/customers" },
    ],
  },
  {
    label: "BUYING",
    items: [
      { icon: ShoppingCart, label: "Purchasing", href: "/purchasing", isNew: true },
      { icon: Package, label: "Buying", href: "/buying" },
    ],
  },
  {
    label: "STOCK",
    items: [
      { icon: BoxIcon, label: "Inventory", href: "/inventory" },
      { icon: BoxIcon, label: "Stock", href: "/stock" },
    ],
  },
  {
    label: "MANUFACTURING",
    items: [
      { icon: Factory, label: "Bill of Materials", href: "/bom" },
      { icon: Factory, label: "Manufacturing", href: "/manufacturing" },
      { icon: Factory, label: "Production", href: "/production" },
    ],
  },
  {
    label: "ASSETS",
    items: [
      { icon: Building2, label: "Assets", href: "/assets" },
    ],
  },
  {
    label: "QUALITY",
    items: [
      { icon: Shield, label: "Quality", href: "/quality" },
    ],
  },
  {
    label: "PROJECTS",
    items: [
      { icon: FolderKanban, label: "Projects", href: "/projects" },
      { icon: FileText, label: "Tasks", href: "/tasks" },
    ],
  },
  {
    label: "CRM",
    items: [
      { icon: UserCircle, label: "CRM", href: "/crm" },
      { icon: Users, label: "Leads", href: "/leads" },
    ],
  },
  {
    label: "SUPPORT",
    items: [
      { icon: Headphones, label: "Support", href: "/support" },
    ],
  },
  {
    label: "WEBSITE",
    items: [
      { icon: Globe, label: "Website", href: "/website" },
    ],
  },
  {
    label: "INTEGRATIONS",
    items: [
      { icon: Plug, label: "Integrations", href: "/integrations", isNew: true },
      { icon: FileText, label: "Forms", href: "/integrations/forms", isNew: true },
      { icon: Wrench, label: "Hardware", href: "/integrations/hardware", isNew: true },
      { icon: Plug, label: "Plugins", href: "/integrations/plugins", isNew: true },
    ],
  },
  {
    label: "ADVANCED",
    items: [
      { icon: Settings, label: "Customize", href: "/customize", isNew: true },
      { icon: FileText, label: "Data", href: "/data", isNew: true },
      { icon: Sparkles, label: "Print Designer", href: "/print-designer", isNew: true },
      { icon: Globe, label: "Offline Mode", href: "/offline", isNew: true },
    ],
  },
  {
    label: "SETTINGS",
    items: [
      { icon: Settings, label: "System Settings", href: "/settings" },
      { icon: Users, label: "Users", href: "/settings/users" },
      { icon: FileText, label: "Templates", href: "/settings/templates" },
      { icon: DollarSign, label: "Payment Gateways", href: "/settings/payment-gateways" },
      { icon: MessageSquare, label: "Notifications", href: "/settings/notifications" },
    ],
  },
];

function SidebarSection({ section, pathname }: { section: MenuSection; pathname: string }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasActiveItem = section.items.some(item => pathname.startsWith(item.href));

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700"
      >
        <span>{section.label}</span>
        {isExpanded ? (
          <ChevronDown className="w-4 h-4" />
        ) : (
          <ChevronRight className="w-4 h-4" />
        )}
      </button>
      
      {isExpanded && (
        <div className="space-y-1">
          {section.items.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-gray-700 hover:bg-gray-100"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.isNew && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
                    NEW
                  </span>
                )}
                {item.badge && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function CompleteSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-white border-r border-gray-200 h-screen flex flex-col">
      {/* Logo / Header */}
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">BookingZone</h1>
            <p className="text-xs text-gray-500">Complete Suite</p>
          </div>
        </Link>
      </div>

      {/* Navigation - Scrollable */}
      <nav className="flex-1 overflow-y-auto px-3 pb-6">
        {menuSections.map((section) => (
          <SidebarSection
            key={section.label}
            section={section}
            pathname={pathname}
          />
        ))}
      </nav>

      {/* User Menu - Fixed at Bottom */}
      <UserMenu />
    </aside>
  );
}

