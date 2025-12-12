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
  Utensils,
  Gift,
  Hotel,
  TrendingUp,
  Briefcase,
  Sparkles,
  Book,
  Video,
  HelpCircle,
  BookOpen,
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
}

const menuSections: MenuSection[] = [
  {
    label: "PUBLIC",
    items: [
      { icon: LayoutDashboard, label: "Home", href: "/" },
      { icon: BookOpen, label: "Help Center", href: "/help", badge: "NEW" },
    ],
  },
  {
    label: "FRONT DESK",
    items: [
      { icon: Users, label: "Check-in", href: "/frontdesk/checkin" },
      { icon: FileText, label: "Guest Folios", href: "/frontdesk/folios" },
      { icon: Building2, label: "Room Status", href: "/frontdesk/rooms" },
      { icon: Calendar, label: "Reservations", href: "/reservations" },
    ],
  },
  {
    label: "HOSPITALITY",
    items: [
      { icon: Sparkles, label: "Experience Builder", href: "/experience-builder", badge: "NEW" },
      { icon: Gift, label: "Guest Experience", href: "/guest-experience", badge: "NEW" },
      { icon: LayoutDashboard, label: "Unified Schedule", href: "/unified-schedule", badge: "NEW" },
      { icon: ShoppingCart, label: "Unified POS", href: "/unified-pos", badge: "NEW" },
      { icon: Calendar, label: "Bookings", href: "/bookings" },
      { icon: Calendar, label: "Calendar View", href: "/bookings/calendar" },
      { icon: Calendar, label: "Reservations", href: "/reservations" },
      { icon: Calendar, label: "Events", href: "/events" },
      { icon: Users, label: "Customers", href: "/customers" },
      { icon: Users, label: "Staff", href: "/staff" },
      { icon: Wrench, label: "Maintenance", href: "/maintenance" },
      { icon: BarChart3, label: "Analytics", href: "/analytics" },
      { icon: FileText, label: "Reports", href: "/reports" },
      { icon: Headphones, label: "Waitlist", href: "/waitlist" },
      { icon: Building2, label: "Multi-Venue", href: "/multi-venue" },
      { icon: Tag, label: "Rewards", href: "/rewards" },
      { icon: Tag, label: "GameCard System", href: "/gamecard" },
      { icon: ShoppingCart, label: "POS System", href: "/pos" },
      { icon: Package, label: "Kitchen Display", href: "/kds" },
      { icon: Building2, label: "Venue Map", href: "/venue-map" },
      { icon: Users, label: "Customer Portal", href: "/customer-portal" },
    ],
  },
  {
    label: "CINEMA",
    items: [
      { icon: Film, label: "Cinema Dashboard", href: "/cinema" },
      { icon: Film, label: "Movies", href: "/cinema/movies" },
      { icon: Calendar, label: "Shows", href: "/cinema/shows" },
      { icon: Users, label: "Seat Selection", href: "/cinema/seat-selection" },
    ],
  },
  {
    label: "ACCOUNTING",
    items: [
      { icon: Landmark, label: "Dashboard", href: "/accounts" },
      { icon: Landmark, label: "Chart of Accounts", href: "/accounts/chart-of-accounts" },
      { icon: FileText, label: "Journal Entry", href: "/accounts/journal-entries" },
      { icon: DollarSign, label: "Finance Dashboard", href: "/finance" },
      { icon: FileText, label: "Transactions", href: "/finance/transactions" },
      { icon: FileText, label: "Adjustments", href: "/finance/adjustments" },
    ],
  },
  {
    label: "SELLING",
    items: [
      { icon: ShoppingCart, label: "Sales Order", href: "/selling/sales-order" },
      { icon: FileText, label: "Quotation", href: "/selling/quotation" },
      { icon: Users, label: "Customers", href: "/selling/customers" },
      { icon: FileText, label: "Sales Invoice", href: "/selling/invoice" },
      { icon: Package, label: "Delivery Note", href: "/selling/delivery-note" },
      { icon: BarChart3, label: "Sales Analytics", href: "/selling/analytics" },
    ],
  },
  {
    label: "BUYING",
    items: [
      { icon: ShoppingCart, label: "Purchase Order", href: "/buying/purchase-order" },
      { icon: FileText, label: "Supplier Quotation", href: "/buying/supplier-quotation" },
      { icon: Users, label: "Supplier", href: "/buying/supplier" },
      { icon: FileText, label: "Purchase Invoice", href: "/buying/invoice" },
      { icon: Package, label: "Purchase Receipt", href: "/buying/receipt" },
    ],
  },
  {
    label: "STOCK",
    items: [
      { icon: BoxIcon, label: "Item", href: "/stock/item" },
      { icon: BoxIcon, label: "Stock Entry", href: "/stock/stock-entry" },
      { icon: BoxIcon, label: "Stock Balance", href: "/stock/balance" },
      { icon: Building2, label: "Warehouse", href: "/stock/warehouse" },
      { icon: FileText, label: "Material Request", href: "/stock/material-request" },
      { icon: BarChart3, label: "Stock Analytics", href: "/stock/analytics" },
    ],
  },
  {
    label: "MANUFACTURING",
    items: [
      { icon: Factory, label: "Work Order", href: "/manufacturing/work-order" },
      { icon: FileText, label: "BOM (Bill of Materials)", href: "/manufacturing/bom" },
      { icon: Factory, label: "Production Plan", href: "/manufacturing/production-plan" },
      { icon: Package, label: "Job Card", href: "/manufacturing/job-card" },
      { icon: BoxIcon, label: "Workstation", href: "/manufacturing/workstation" },
    ],
  },
  {
    label: "ASSETS",
    items: [
      { icon: Building2, label: "Asset", href: "/assets/asset" },
      { icon: FileText, label: "Asset Category", href: "/assets/category" },
      { icon: Wrench, label: "Asset Maintenance", href: "/assets/maintenance" },
      { icon: FileText, label: "Asset Movement", href: "/assets/movement" },
      { icon: DollarSign, label: "Asset Depreciation", href: "/assets/depreciation" },
    ],
  },
  {
    label: "QUALITY",
    items: [
      { icon: Shield, label: "Quality Inspection", href: "/quality/inspection" },
      { icon: FileText, label: "Quality Goal", href: "/quality/goal" },
      { icon: Shield, label: "Quality Procedure", href: "/quality/procedure" },
      { icon: FileText, label: "Quality Review", href: "/quality/review" },
    ],
  },
  {
    label: "PROJECTS",
    items: [
      { icon: FolderKanban, label: "Project", href: "/projects/project" },
      { icon: FileText, label: "Task", href: "/projects/task" },
      { icon: Users, label: "Timesheet", href: "/projects/timesheet" },
      { icon: BarChart3, label: "Project Analytics", href: "/projects/analytics" },
    ],
  },
  {
    label: "CRM",
    items: [
      { icon: UserCircle, label: "Lead", href: "/crm/lead" },
      { icon: Users, label: "Opportunity", href: "/crm/opportunity" },
      { icon: UserCircle, label: "Customer", href: "/crm/customer" },
      { icon: FileText, label: "Campaign", href: "/crm/campaign" },
      { icon: BarChart3, label: "CRM Analytics", href: "/crm/analytics" },
    ],
  },
  {
    label: "SUPPORT",
    items: [
      { icon: Headphones, label: "Issue", href: "/support/issue" },
      { icon: FileText, label: "Service Level Agreement", href: "/support/sla" },
      { icon: Users, label: "Warranty Claim", href: "/support/warranty" },
    ],
  },
  {
    label: "WEBSITE",
    items: [
      { icon: Globe, label: "Web Page", href: "/website/page" },
      { icon: FileText, label: "Blog Post", href: "/website/blog" },
      { icon: Package, label: "Web Form", href: "/website/form" },
    ],
  },
  {
    label: "PROMOTIONS",
    items: [
      { icon: Tag, label: "Promo Codes", href: "/promotions/codes" },
      { icon: Gift, label: "Gift Cards", href: "/promotions/giftcards" },
      { icon: Tag, label: "Item Deals", href: "/promotions/item-deals" },
      { icon: Tag, label: "Tag Deals", href: "/promotions/tag-deals" },
      { icon: Users, label: "Memberships", href: "/promotions/memberships" },
      { icon: Tag, label: "Tags", href: "/promotions/tags" },
    ],
  },
  {
    label: "SERVICES",
    items: [
      { icon: Package, label: "Services", href: "/services" },
      { icon: Tag, label: "Categories", href: "/services/categories" },
      { icon: Package, label: "Items", href: "/services/items" },
      { icon: Settings, label: "Configuration", href: "/services/config" },
    ],
  },
  {
    label: "SETUP",
    items: [
      { icon: Settings, label: "Setup", href: "/setup" },
      { icon: Building2, label: "Business", href: "/setup/business" },
      { icon: Building2, label: "Outlets", href: "/setup/outlets" },
      { icon: Building2, label: "Venues", href: "/setup/venues" },
    ],
  },
  {
    label: "HOTEL",
    items: [
      { icon: Hotel, label: "Front Desk", href: "/frontdesk" },
      { icon: Wrench, label: "Housekeeping", href: "/housekeeping" },
      { icon: Hotel, label: "Reservations", href: "/reservations" },
    ],
  },
  {
    label: "SETTINGS",
    items: [
      { icon: Settings, label: "System Settings", href: "/settings" },
      { icon: Users, label: "Users", href: "/settings/users" },
      { icon: Plug, label: "Integrations", href: "/settings/integrations" },
      { icon: FileText, label: "Templates", href: "/settings/templates" },
      { icon: DollarSign, label: "Payment Gateways", href: "/settings/payment-gateways" },
      { icon: FileText, label: "Notifications", href: "/settings/notifications" },
    ],
  },
  {
    label: "HELP & SUPPORT",
    items: [
      { icon: BookOpen, label: "Help Center", href: "/help" },
      { icon: Video, label: "Video Tutorials", href: "/help#videos" },
      { icon: Book, label: "User Guides", href: "/help#guides" },
      { icon: HelpCircle, label: "Contact Support", href: "/help#support" },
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
                {item.badge && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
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
            <p className="text-xs text-gray-500">Admin Panel</p>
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

