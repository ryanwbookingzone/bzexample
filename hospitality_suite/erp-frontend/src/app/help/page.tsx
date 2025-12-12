'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, Book, Video, FileText, Users, Settings, 
  ShoppingCart, Calendar, DollarSign, Home, Sparkles,
  ChevronRight, Play, Download, ExternalLink, X, Mail, MessageCircle,
  MousePointerClick
} from 'lucide-react';

interface GuideCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  guides: Guide[];
}

interface Guide {
  id: string;
  title: string;
  type: 'video' | 'article' | 'quickstart' | 'tour';
  duration?: string;
  views: number;
  rating: number;
  content?: string;
  videoUrl?: string;
  tourId?: string;
  targetPath?: string;
}

interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  description: string;
  views: number;
  rating: number;
  videoUrl?: string;
  tourId?: string;
  targetPath?: string;
}

export default function HelpCenter() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Guide content
  const guideContent: Record<string, string> = {
    intro: `# Welcome to BookingZone

BookingZone is your all-in-one solution for managing bookings, reservations, and guest experiences.

## Key Features

- **AI-Powered Booking**: Book activities using natural language commands
- **Unified POS**: Process sales, track inventory, and manage transactions
- **Front Desk Operations**: Check-in/check-out, room management, guest folios
- **Real-time Analytics**: Track performance with live dashboards and reports
- **Mobile-First Design**: Access everything from any device

## Getting Started

1. **Login**: Use your credentials provided by your administrator
2. **Set Up Your Profile**: Navigate to Settings > Profile to customize your experience
3. **Explore the Dashboard**: Familiarize yourself with the main navigation and widgets
4. **Try the AI Assistant**: Click the purple AI button to book your first activity

## Next Steps

- Complete the 5-Minute Quick Start tutorial
- Watch the Dashboard Overview video
- Join our community forum for tips and best practices`,

    navigation: `# Platform Navigation Guide

## Main Navigation

The left sidebar contains all main features:

### PUBLIC Section
- **Home**: Dashboard overview
- **Help Center**: Access this guide and video tutorials (you are here!)

### FRONT DESK Section
- **Check-in**: Guest arrival processing
- **Guest Folios**: Manage guest bills and charges
- **Room Status**: View and update room availability
- **Reservations**: Manage bookings and reservations

### HOSPITALITY Section
- **Experience Builder**: Create and manage activities
- **Guest Experience**: View guest bookings
- **Unified Schedule**: Calendar view of all activities
- **Unified POS**: Point of sale system
- **Bookings**: Booking management
- **Calendar View**: Timeline view of reservations
- **Events**: Event management

## Keyboard Shortcuts

- **Ctrl/Cmd + K**: Open search
- **Ctrl/Cmd + B**: Toggle sidebar
- **Ctrl/Cmd + /**: Show keyboard shortcuts
- **ESC**: Close modals and dialogs

## Search

Click the search icon in the top bar to search across:
- Bookings
- Customers
- Activities
- Events
- Help articles`,

    'quick-start': `# 5-Minute Quick Start

## Step 1: Login (30 seconds)
- Navigate to your BookingZone URL
- Enter your username and password
- Click "Sign In"

## Step 2: Explore Dashboard (1 minute)
- Review today's bookings on the main dashboard
- Check revenue metrics and key stats
- Notice the AI Assistant button (purple, bottom right)

## Step 3: Try AI Booking (2 minutes)
1. Click the AI Assistant button
2. Say or type: "Book a party for 10 kids on Saturday at 2pm"
3. Review the AI's response and confirm the booking
4. View the booking in your calendar

## Step 4: Check a Guest In (1 minute)
1. Click "Check-in" in the sidebar
2. Search for the guest by name or booking ID
3. Review booking details
4. Click "Complete Check-in"

## Step 5: Process a POS Sale (30 seconds)
1. Navigate to Unified POS
2. Click items to add to cart
3. Enter payment amount
4. Complete the transaction

**Congratulations!** You've completed the basics. Next, explore more advanced features like the Experience Builder and Reports & Analytics.`,

    'ai-intro': `# AI Booking Introduction

## What is AI Booking?

BookingZone's AI Booking Assistant uses natural language processing to understand your requests and complete bookings instantly.

## How It Works

1. **Speak or Type**: Use natural language like you would with a human assistant
2. **AI Understands**: The system interprets your intent, dates, guest counts, and preferences
3. **Instant Booking**: The AI creates the booking and confirms availability
4. **Review & Confirm**: You review the details and complete the booking

## Example Commands

- "Book a birthday party for 12 kids this Saturday at 3pm"
- "I need a VIP room for 8 guests next Friday evening"
- "Find me availability for a corporate event with 50 people"
- "Move the Johnson party from 2pm to 4pm on Sunday"

## Key Benefits

- **Speed**: Book in seconds instead of minutes
- **Accuracy**: AI prevents double-bookings and conflicts
- **Natural**: No need to learn complex forms or menus
- **Smart**: AI suggests optimal times and packages

## Getting Started

Click the purple AI button (bottom right) and try saying:
"Show me what's available for a party of 10 this weekend"`,

    'ai-commands': `# Natural Language Commands

## Booking Commands

- "Book [activity] for [count] on [date] at [time]"
- "Reserve [room/venue] for [guests] next [day]"
- "Schedule [event type] with [specifications]"

## Modification Commands

- "Move [booking] to [new date/time]"
- "Cancel the [customer name] booking"
- "Add [count] more guests to [booking]"
- "Change [booking] to [new activity/room]"

## Query Commands

- "What's available for [date/time]?"
- "Show me [customer]'s bookings"
- "When is the next [activity]?"
- "How many people are booked today?"

## Pro Tips

1. **Be Specific**: Include guest count, date, and time for best results
2. **Use Names**: Reference customers by name for faster lookup
3. **Ask Questions**: The AI can explain options and suggest alternatives
4. **Confirm Details**: Always review AI-generated bookings before finalizing`,
  };

  const categories: GuideCategory[] = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: <Sparkles className="w-6 h-6" />,
      description: 'Learn the basics of BookingZone',
      guides: [
        { 
          id: 'intro', 
          title: 'Welcome to BookingZone', 
          type: 'tour', 
          duration: '5 mins', 
          views: 0, 
          rating: 4.9,
          content: 'Interactive tour of the platform',
          tourId: 'dashboard',
          targetPath: '/'
        },
        { 
          id: 'dashboard', 
          title: 'Dashboard Overview', 
          type: 'tour', 
          duration: '3 mins', 
          views: 0, 
          rating: 4.8,
          content: 'Walkthrough of dashboard widgets',
          tourId: 'dashboard',
          targetPath: '/'
        },
        { 
          id: 'quick-start', 
          title: '5-Minute Quick Start', 
          type: 'quickstart', 
          duration: '5:00', 
          views: 2100, 
          rating: 4.9,
          content: guideContent['quick-start'],
          videoUrl: '/videos/quick-start.mp4'
        },
        { 
          id: 'navigation', 
          title: 'Platform Navigation Guide', 
          type: 'article', 
          views: 850, 
          rating: 4.7,
          content: guideContent.navigation
        },
      ]
    },
    {
      id: 'ai-booking',
      title: 'AI Booking Assistant',
      icon: <Sparkles className="w-6 h-6 text-purple-600" />,
      description: 'Use AI to book activities instantly',
      guides: [
        { 
          id: 'ai-intro', 
          title: 'AI Booking Introduction', 
          type: 'video', 
          duration: '4:15', 
          views: 0, 
          rating: 5.0,
          content: guideContent['ai-intro'],
          videoUrl: '/videos/AI_Booking_Assistant.mp4'
        },
        { 
          id: 'ai-commands', 
          title: 'Natural Language Commands', 
          type: 'article', 
          views: 0, 
          rating: 4.8,
          content: guideContent['ai-commands']
        },
        { 
          id: 'ai-tips', 
          title: '10 Pro Tips for AI Booking', 
          type: 'quickstart', 
          duration: '6:30', 
          views: 950, 
          rating: 4.9,
          content: '# 10 Pro Tips for AI Booking\n\n1. **Be Specific**: Always include guest count, date, and time\n2. **Use Natural Language**: Talk to the AI like a human\n3. **Ask for Options**: Request multiple time slots or alternatives\n4. **Verify Details**: Review booking before confirming\n5. **Use Names**: Reference customers by name for faster lookup\n6. **Check Availability**: Ask "What\'s available?" before booking\n7. **Modify Easily**: Just say "Move booking to..." to reschedule\n8. **Bundle Requests**: Book multiple activities in one command\n9. **Set Preferences**: Tell the AI your preferred times/venues\n10. **Provide Feedback**: Help improve AI accuracy with corrections'
        },
        { 
          id: 'ai-examples', 
          title: 'Real Booking Examples', 
          type: 'video', 
          duration: '8:45', 
          views: 1400, 
          rating: 4.9,
          content: 'Real booking examples content...',
          videoUrl: '/videos/ai-magic.mp4'
        },
      ]
    },
    {
      id: 'bookings',
      title: 'Bookings & Reservations',
      icon: <Calendar className="w-6 h-6 text-blue-600" />,
      description: 'Manage bookings and reservations',
      guides: [
        { 
          id: 'create-booking', 
          title: 'Creating a Booking', 
          type: 'tour', 
          duration: '4 mins', 
          views: 2200, 
          rating: 4.8, 
          content: 'Interactive guide to creating bookings',
          tourId: 'bookings',
          targetPath: '/bookings'
        },
        { id: 'modify-booking', title: 'Modifying Existing Bookings', type: 'video', duration: '4:50', views: 1100, rating: 4.7, content: '# Modifying Existing Bookings\n\nMake changes to existing reservations quickly and easily.\n\n## What You Can Modify\n\n- Date and time\n- Guest count\n- Activity or room type\n- Special requests\n- Payment method', videoUrl: '/videos/daily-workflow.mp4' },
        { id: 'group-bookings', title: 'Managing Group Reservations', type: 'article', views: 890, rating: 4.6, content: '# Managing Group Reservations\n\nHandle large group bookings with ease.\n\n## Group Booking Features\n\n- Bulk guest entry\n- Group pricing discounts\n- Split billing options\n- Coordinated scheduling\n- Group communication tools' },
        { id: 'booking-calendar', title: 'Using the Calendar View', type: 'quickstart', duration: '3:20', views: 1500, rating: 4.8, content: '# Using the Calendar View\n\nVisualize all your bookings in a comprehensive calendar interface.\n\n## Calendar Features\n\n- Day, week, and month views\n- Drag-and-drop rescheduling\n- Color-coded booking statuses\n- Quick booking details\n- Print and export options' },
      ]
    },
    {
      id: 'pos',
      title: 'Point of Sale (POS)',
      icon: <ShoppingCart className="w-6 h-6 text-green-600" />,
      description: 'Process sales and transactions',
      guides: [
        { id: 'pos-basics', title: 'POS System Basics', type: 'video', duration: '7:15', views: 1650, rating: 4.9, content: '# POS System Basics\n\nMaster the fundamentals of our point-of-sale system.\n\n## Core Functions\n\n- Adding items to cart\n- Applying discounts\n- Processing payments (cash, card, digital)\n- Printing receipts\n- Handling returns\n\n## Quick Tips\n\n- Use barcode scanner for speed\n- Apply member discounts automatically\n- Split payments between multiple methods', videoUrl: '/videos/pos-basics.mp4' },
        { id: 'payment-processing', title: 'Payment Processing', type: 'video', duration: '5:40', views: 1320, rating: 4.8, content: '# Payment Processing\n\nAccept all payment types securely and efficiently.\n\n## Supported Payment Methods\n\n- Cash\n- Credit/Debit cards\n- Mobile payments (Apple Pay, Google Pay)\n- Gift cards\n- Account charging\n\n## Security Best Practices\n\n- Verify card holder ID for large purchases\n- Check signature on receipts\n- Handle cash securely', videoUrl: '/videos/POS_Quick_Tour.mp4' },
        { id: 'refunds', title: 'Processing Refunds & Voids', type: 'article', views: 780, rating: 4.7, content: '# Processing Refunds & Voids\n\nHandle returns and corrections professionally.\n\n## Refund Process\n\n1. Locate original transaction\n2. Verify receipt or booking\n3. Select items to refund\n4. Process refund to original payment method\n5. Provide refund receipt\n\n## Void vs Refund\n\n- **Void**: Cancel transaction before settlement (same day)\n- **Refund**: Return money after settlement (different day)' },
        { id: 'pos-reports', title: 'Daily Sales Reports', type: 'quickstart', duration: '4:00', views: 1100, rating: 4.8, content: '# Daily Sales Reports\n\nGenerate and review daily sales summaries.\n\n## Key Metrics\n\n- Total sales\n- Transaction count\n- Average transaction value\n- Payment method breakdown\n- Top selling items\n- Hourly sales trends\n\n## End-of-Day Process\n\n1. Run daily sales report\n2. Count cash drawer\n3. Reconcile credit card batches\n4. Report discrepancies' },
      ]
    },
    {
      id: 'frontdesk',
      title: 'Front Desk Operations',
      icon: <Home className="w-6 h-6 text-indigo-600" />,
      description: 'Check-in, check-out, and guest management',
      guides: [
        { id: 'checkin', title: 'Guest Check-In Process', type: 'video', duration: '8:20', views: 1900, rating: 4.9, content: '# Guest Check-In Process\n\nProvide a seamless check-in experience.\n\n## Check-In Steps\n\n1. Verify reservation\n2. Confirm guest details\n3. Collect payment/deposit\n4. Issue wristbands/passes\n5. Explain facility rules\n6. Provide welcome packet\n\n## Important Checks\n\n- ID verification\n- Credit card authorization\n- Special requests noted\n- Allergy alerts\n- VIP status', videoUrl: '/videos/front-desk-checkin.mp4' },
        { id: 'checkout', title: 'Guest Check-Out & Billing', type: 'video', duration: '6:45', views: 1600, rating: 4.8, content: '# Guest Check-Out & Billing\n\nComplete the guest stay with efficient checkout.\n\n## Check-Out Procedure\n\n1. Review guest folio\n2. Add any final charges\n3. Apply discounts/credits\n4. Process final payment\n5. Collect feedback\n6. Thank guest for visit\n\n## Billing Tips\n\n- Review all charges with guest\n- Offer email receipt option\n- Process loyalty points\n- Invite them back', videoUrl: '/videos/Front_Desk_Essentials.mp4' },
        { id: 'folios', title: 'Managing Guest Folios', type: 'article', views: 950, rating: 4.7, content: '# Managing Guest Folios\n\nTrack all guest charges and payments.\n\n## Folio Functions\n\n- View all charges\n- Add manual charges\n- Apply credits/refunds\n- Split folios\n- Transfer charges between rooms\n- Print interim statements\n\n## Common Charges\n\n- Room charges\n- Food & beverage\n- Activities\n- Retail purchases\n- Service fees\n- Taxes' },
        { id: 'room-assignment', title: 'Room Assignment & Management', type: 'quickstart', duration: '5:30', views: 1200, rating: 4.8, content: '# Room Assignment & Management\n\nOptimize room utilization and guest satisfaction.\n\n## Room Status Codes\n\n- **Clean**: Ready for occupancy\n- **Dirty**: Needs housekeeping\n- **Inspected**: Cleaned and approved\n- **Out of Order**: Maintenance required\n- **Occupied**: Guest checked in\n\n## Assignment Best Practices\n\n- Assign rooms based on guest preferences\n- Consider proximity requests\n- Honor VIP upgrades\n- Block adjoining rooms for groups' },
      ]
    },
    {
      id: 'customers',
      title: 'Customer Management',
      icon: <Users className="w-6 h-6 text-orange-600" />,
      description: 'CRM and customer profiles',
      guides: [
        { id: 'customer-profiles', title: 'Creating Customer Profiles', type: 'video', duration: '5:50', views: 1400, rating: 4.8, content: '# Creating Customer Profiles\n\nBuild comprehensive guest databases.\n\n## Profile Information\n\n- Contact details\n- Booking history\n- Preferences & allergies\n- Loyalty status\n- Communication preferences\n- Special notes\n\n## Benefits of Complete Profiles\n\n- Personalized service\n- Faster future bookings\n- Targeted marketing\n- Loyalty tracking', videoUrl: '/videos/complete-tour.mp4' },
        { id: 'customer-history', title: 'Viewing Customer History', type: 'article', views: 820, rating: 4.6, content: '# Viewing Customer History\n\nAccess complete guest interaction history.\n\n## Available History\n\n- Past bookings\n- Total spend\n- Favorite activities\n- Communication log\n- Feedback & reviews\n- Loyalty points balance\n\n## Using History Data\n\n- Personalize recommendations\n- Identify VIP guests\n- Resolve disputes\n- Improve service' },
        { id: 'loyalty-rewards', title: 'Loyalty & Rewards Program', type: 'video', duration: '7:30', views: 1550, rating: 4.9, content: '# Loyalty & Rewards Program\n\nReward repeat guests and build loyalty.\n\n## Program Features\n\n- Points for every dollar spent\n- Tier levels (Bronze, Silver, Gold, Platinum)\n- Exclusive member benefits\n- Birthday rewards\n- Referral bonuses\n\n## Member Benefits\n\n- Discounted rates\n- Priority booking\n- Free upgrades\n- Special event access', videoUrl: '/videos/complete-tour.mp4' },
        { id: 'customer-communication', title: 'Email & SMS Communication', type: 'quickstart', duration: '4:15', views: 980, rating: 4.7, content: '# Email & SMS Communication\n\nStay connected with your guests.\n\n## Automated Messages\n\n- Booking confirmations\n- Reminders (24 hours before)\n- Check-in instructions\n- Post-visit thank you\n- Feedback requests\n\n## Campaign Types\n\n- Promotional offers\n- Event announcements\n- Seasonal campaigns\n- Re-engagement messages' },
      ]
    },
    {
      id: 'reporting',
      title: 'Reports & Analytics',
      icon: <DollarSign className="w-6 h-6 text-emerald-600" />,
      description: 'Financial reports and business insights',
      guides: [
        { id: 'daily-reports', title: 'Daily Sales Reports', type: 'video', duration: '6:00', views: 1700, rating: 4.8, content: '# Daily Sales Reports\n\nTrack daily performance metrics.\n\n## Key Reports\n\n- Revenue summary\n- Transaction breakdown\n- Payment method analysis\n- Top products/activities\n- Hourly trends\n- Staff performance\n\n## Using Reports\n\n- Identify peak hours\n- Optimize staffing\n- Track promotions\n- Monitor goals', videoUrl: '/videos/Dashboard_Overview.mp4' },
        { id: 'analytics-dashboard', title: 'Analytics Dashboard Guide', type: 'video', duration: '9:15', views: 1300, rating: 4.9, content: '# Analytics Dashboard Guide\n\nLeverage real-time business intelligence.\n\n## Dashboard Widgets\n\n- Revenue trends\n- Booking pipeline\n- Occupancy rates\n- Customer satisfaction\n- Revenue per guest\n- Conversion rates\n\n## Customization\n\n- Add/remove widgets\n- Set date ranges\n- Compare periods\n- Export data', videoUrl: '/videos/Dashboard_Overview.mp4' },
        { id: 'custom-reports', title: 'Creating Custom Reports', type: 'article', views: 650, rating: 4.6, content: '# Creating Custom Reports\n\nBuild reports tailored to your needs.\n\n## Report Builder\n\n- Select data sources\n- Choose fields to include\n- Apply filters\n- Set grouping/sorting\n- Schedule automated delivery\n\n## Popular Custom Reports\n\n- VIP guest spending\n- Activity profitability\n- Staff productivity\n- Marketing campaign ROI\n- Seasonal trends' },
        { id: 'export-data', title: 'Exporting Data', type: 'quickstart', duration: '3:40', views: 890, rating: 4.7, content: '# Exporting Data\n\nExport data for external analysis.\n\n## Export Formats\n\n- Excel (XLSX)\n- CSV\n- PDF\n- JSON\n\n## Exportable Data\n\n- Transaction history\n- Guest lists\n- Booking details\n- Financial summaries\n- Inventory levels\n\n## Security Note\n\nExported data contains sensitive information - handle securely!' },
      ]
    },
    {
      id: 'admin',
      title: 'System Administration',
      icon: <Settings className="w-6 h-6 text-red-600" />,
      description: 'Settings, users, and configuration',
      guides: [
        { id: 'user-management', title: 'Managing Users & Permissions', type: 'video', duration: '10:20', views: 950, rating: 4.8, content: '# Managing Users & Permissions\n\nControl system access and permissions.\n\n## User Roles\n\n- **Admin**: Full system access\n- **Manager**: Operational management\n- **Front Desk**: Guest services\n- **Staff**: Limited operational access\n- **Guest**: Self-service portal\n\n## Permission Management\n\n- Assign roles to users\n- Customize permissions\n- Enable/disable features\n- Set access restrictions\n- Monitor user activity', videoUrl: '/videos/complete-tour.mp4' },
        { id: 'system-settings', title: 'System Settings Overview', type: 'article', views: 720, rating: 4.7, content: '# System Settings Overview\n\nConfigure BookingZone to match your business.\n\n## Key Settings\n\n- Business information\n- Operating hours\n- Tax rates\n- Currency & language\n- Email templates\n- Branding & logo\n\n## Advanced Settings\n\n- Payment gateways\n- Integrations\n- API access\n- Backup schedules\n- Security policies' },
        { id: 'payment-gateways', title: 'Configuring Payment Gateways', type: 'video', duration: '8:50', views: 680, rating: 4.6, content: '# Configuring Payment Gateways\n\nSet up secure payment processing.\n\n## Supported Gateways\n\n- Stripe\n- Square\n- PayPal\n- Authorize.net\n- Braintree\n\n## Setup Process\n\n1. Choose gateway\n2. Enter API credentials\n3. Configure settings\n4. Test transactions\n5. Enable live mode\n\n## Security\n\n- PCI compliance maintained\n- Encrypted transactions\n- Secure credential storage', videoUrl: '/videos/complete-tour.mp4' },
        { id: 'integrations', title: 'Third-Party Integrations', type: 'quickstart', duration: '7:00', views: 820, rating: 4.7, content: '# Third-Party Integrations\n\nConnect BookingZone to your other business tools.\n\n## Available Integrations\n\n- **Accounting**: QuickBooks, Xero\n- **Marketing**: Mailchimp, Constant Contact\n- **CRM**: Salesforce, HubSpot\n- **Analytics**: Google Analytics\n- **Social**: Facebook, Instagram\n\n## Integration Benefits\n\n- Automated data sync\n- Reduced manual entry\n- Unified reporting\n- Enhanced capabilities' },
      ]
    },
  ];

  const featuredVideos: VideoItem[] = [
    {
      id: 'complete-tour',
      title: 'Complete Platform Tour',
      thumbnail: '🚀',
      duration: 'Interactive',
      description: 'Start an interactive walkthrough of the entire platform',
      views: 5400,
      rating: 5.0,
      tourId: 'dashboard',
      targetPath: '/'
    },
    {
      id: 'daily-workflow',
      title: 'Daily Operations Workflow',
      thumbnail: '📋',
      duration: 'Interactive',
      description: 'Guided walkthrough of morning opening procedures',
      views: 3200,
      rating: 4.9,
      tourId: 'daily-ops',
      targetPath: '/'
    },
    {
      id: 'ai-magic',
      title: 'AI Booking Magic',
      thumbnail: '✨',
      duration: '8:45',
      description: 'See how AI transforms the booking experience',
      views: 0,
      rating: 5.0,
      videoUrl: '/videos/ai-magic.mp4'
    },
  ];

  // Click handlers
  const handleVideoClick = (video: VideoItem) => {
    if (video.tourId) {
      const target = video.targetPath || '/';
      router.push(`${target}?tour=${video.tourId}`);
      return;
    }
    setSelectedVideo(video);
    setShowVideoModal(true);
  };

  const handleGuideClick = (guide: Guide) => {
    if (guide.tourId) {
      const target = guide.targetPath || '/';
      router.push(`${target}?tour=${guide.tourId}`);
      return;
    }
    setSelectedGuide(guide);
    setShowGuideModal(true);
  };

  const handleDownload = (type: string) => {
    alert(`Downloading ${type}... (Feature coming soon!)`);
  };

  const handleContact = (method: string) => {
    if (method === 'support') {
      window.location.href = 'mailto:support@bookingzone.com?subject=Help Request';
    } else if (method === 'demo') {
      alert('Demo request submitted! We\'ll contact you within 24 hours.');
    } else if (method === 'forum') {
      alert('Community forum coming soon!');
    }
  };

  const filteredCategories = categories.filter(cat => 
    searchQuery === '' || 
    cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.guides.some(g => g.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <Book className="w-12 h-12" />
            <h1 className="text-4xl font-bold">Help Center</h1>
          </div>
          <p className="text-xl text-purple-100 mb-8">
            Comprehensive guides, interactive tours, and documentation
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search guides, tutorials, features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 text-lg shadow-lg focus:ring-4 focus:ring-purple-300 outline-none"
            />
          </div>

          {/* Quick Stats */}
          <div className="flex justify-center gap-8 mt-8 text-sm">
            <div>
              <div className="text-2xl font-bold">3</div>
              <div className="text-purple-200">Interactive Tours</div>
            </div>
            <div>
              <div className="text-2xl font-bold">100+</div>
              <div className="text-purple-200">Articles</div>
            </div>
            <div>
              <div className="text-2xl font-bold">25K+</div>
              <div className="text-purple-200">Views</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Featured Videos */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <MousePointerClick className="w-8 h-8 text-purple-600" />
            Featured Interactive Tours
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredVideos.map((video) => (
              <div 
                key={video.id} 
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group cursor-pointer"
                onClick={() => handleVideoClick(video)}
              >
                <div className="h-48 bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-6xl relative">
                  {video.thumbnail}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    {video.tourId ? (
                      <MousePointerClick className="w-16 h-16 text-white" />
                    ) : (
                      <Play className="w-16 h-16 text-white" />
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-purple-600 font-semibold">{video.duration}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm font-semibold">{video.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{video.title}</h3>
                  <p className="text-gray-600 mb-4">{video.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{video.views.toLocaleString()} views</span>
                    <button 
                      className="text-purple-600 font-semibold hover:underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleVideoClick(video);
                      }}
                    >
                      {video.tourId ? 'Start Tour →' : 'Watch Now →'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Guide Categories */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-600" />
            Browse by Category
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredCategories.map((category) => (
              <div 
                key={category.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all cursor-pointer"
                onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg">
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                      <p className="text-gray-600 text-sm">{category.description}</p>
                    </div>
                  </div>
                  <ChevronRight 
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      activeCategory === category.id ? 'rotate-90' : ''
                    }`}
                  />
                </div>

                {activeCategory === category.id && (
                  <div className="mt-4 space-y-2 border-t pt-4">
                    {category.guides.map((guide) => (
                      <div 
                        key={guide.id}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-purple-50 transition-colors cursor-pointer group"
                        onClick={(e) => {
                           e.stopPropagation();
                           handleGuideClick(guide);
                        }}
                      >
                        <div className="flex items-center gap-3">
                          {guide.type === 'video' && <Video className="w-4 h-4 text-purple-600" />}
                          {guide.type === 'article' && <FileText className="w-4 h-4 text-blue-600" />}
                          {guide.type === 'quickstart' && <Sparkles className="w-4 h-4 text-green-600" />}
                          {guide.type === 'tour' && <MousePointerClick className="w-4 h-4 text-amber-600" />}
                          <div>
                            <div className="font-semibold text-gray-900 group-hover:text-purple-600">
                              {guide.title}
                            </div>
                            {guide.duration && (
                              <div className="text-xs text-gray-500">{guide.duration}</div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <span className="text-yellow-500">★</span>
                            {guide.rating}
                          </span>
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-gray-600">{category.guides.length} guides</span>
                  <button className="text-purple-600 font-semibold hover:underline">
                    View All →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Download Resources */}
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Download Resources</h2>
          <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
            Get comprehensive PDF guides, quick reference cards, and video tutorial playlists
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => handleDownload('Complete User Guide PDF')}
              className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Complete User Guide (PDF)
            </button>
            <button 
              onClick={() => handleDownload('Quick Reference Cards')}
              className="bg-white/20 backdrop-blur text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Quick Reference Cards
            </button>
            <button 
              onClick={() => handleDownload('Video Tutorial Playlist')}
              className="bg-white/20 backdrop-blur text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all flex items-center gap-2"
            >
              <Video className="w-5 h-5" />
              Video Tutorial Playlist
            </button>
          </div>
        </div>

        {/* Need More Help */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still need help?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => handleContact('support')}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Contact Support
            </button>
            <button 
              onClick={() => handleContact('demo')}
              className="px-6 py-3 bg-white text-gray-700 rounded-lg font-semibold hover:shadow-lg transition-all border-2 border-gray-200 flex items-center gap-2"
            >
              <Play className="w-5 h-5" />
              Request a Demo
            </button>
            <button 
              onClick={() => handleContact('forum')}
              className="px-6 py-3 bg-white text-gray-700 rounded-lg font-semibold hover:shadow-lg transition-all border-2 border-gray-200 flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Join Community Forum
            </button>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideoModal && selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setShowVideoModal(false)}>
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedVideo.title}</h2>
                <p className="text-gray-600 mt-1">{selectedVideo.description}</p>
              </div>
              <button
                onClick={() => setShowVideoModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="aspect-video bg-black flex items-center justify-center relative">
              {selectedVideo.videoUrl ? (
                <video 
                    src={selectedVideo.videoUrl} 
                    controls 
                    autoPlay 
                    className="w-full h-full"
                >
                    Your browser does not support the video tag.
                </video>
              ) : (
                <div className="text-center text-white p-12">
                    <div className="text-8xl mb-6">{selectedVideo.thumbnail}</div>
                    <h3 className="text-3xl font-bold mb-4">Video Coming Soon!</h3>
                    <p className="text-xl text-purple-100 mb-8">
                    This video is currently being produced using AI technology
                    </p>
                </div>
              )}
            </div>
            <div className="p-6 bg-gray-50">
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Duration: {selectedVideo.duration}
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-yellow-500">★</span>
                  Rating: {selectedVideo.rating}
                </span>
                <span className="text-purple-600 font-semibold">📹 {selectedVideo.videoUrl ? 'Now Playing' : 'Coming Soon'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Guide Modal */}
      {showGuideModal && selectedGuide && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setShowGuideModal(false)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedGuide.title}</h2>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                  {selectedGuide.type === 'video' && <span className="flex items-center gap-1"><Video className="w-4 h-4" /> Video Tutorial</span>}
                  {selectedGuide.type === 'article' && <span className="flex items-center gap-1"><FileText className="w-4 h-4" /> Article</span>}
                  {selectedGuide.type === 'quickstart' && <span className="flex items-center gap-1"><Sparkles className="w-4 h-4" /> Quick Start</span>}
                  {selectedGuide.type === 'tour' && <span className="flex items-center gap-1"><MousePointerClick className="w-4 h-4" /> Interactive Tour</span>}
                  {selectedGuide.duration && <span>{selectedGuide.duration}</span>}
                  <span className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    {selectedGuide.rating}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowGuideModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {selectedGuide.type === 'video' ? (
              <div className="aspect-video bg-black flex items-center justify-center">
                {selectedGuide.videoUrl ? (
                  <video 
                      src={selectedGuide.videoUrl} 
                      controls 
                      className="w-full h-full"
                  >
                      Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="text-center text-white p-8">
                    <Video className="w-24 h-24 mx-auto mb-4 opacity-80" />
                    <h3 className="text-2xl font-bold mb-2">Video Tutorial Coming Soon</h3>
                    <p className="text-purple-100 mb-4">Generate this video using our AI system</p>
                  </div>
                )}
              </div>
            ) : null}
            
            <div className="flex-1 overflow-y-auto p-6">
              <div className="prose prose-purple max-w-none">
                {selectedGuide.content ? (
                  <div className="whitespace-pre-wrap">
                    {selectedGuide.content.split('\n').map((line, index) => {
                      if (line.startsWith('# ')) {
                        return <h1 key={index} className="text-3xl font-bold mb-4 mt-6">{line.substring(2)}</h1>;
                      } else if (line.startsWith('## ')) {
                        return <h2 key={index} className="text-2xl font-bold mb-3 mt-5">{line.substring(3)}</h2>;
                      } else if (line.startsWith('### ')) {
                        return <h3 key={index} className="text-xl font-bold mb-2 mt-4">{line.substring(4)}</h3>;
                      } else if (line.startsWith('- ')) {
                        return <li key={index} className="ml-6 mb-1">{line.substring(2)}</li>;
                      } else if (line.trim() === '') {
                        return <br key={index} />;
                      } else if (line.match(/^\d+\./)) {
                        return <li key={index} className="ml-6 mb-1 list-decimal">{line.replace(/^\d+\.\s*/, '')}</li>;
                      } else if (line.startsWith('**') && line.endsWith('**')) {
                        return <p key={index} className="font-bold mb-2">{line.replace(/\*\*/g, '')}</p>;
                      } else {
                        return <p key={index} className="mb-2">{line}</p>;
                      }
                    })}
                  </div>
                ) : (
                  <p className="text-gray-600">Content coming soon...</p>
                )}
              </div>
            </div>
            
            <div className="p-6 bg-gray-50 border-t flex justify-between items-center">
              <span className="text-sm text-gray-600">{selectedGuide.views.toLocaleString()} views</span>
              <div className="flex gap-3">
                {selectedGuide.tourId && (
                  <button 
                    onClick={() => handleGuideClick(selectedGuide)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2"
                  >
                    <MousePointerClick className="w-4 h-4" />
                    Start Interactive Tour
                  </button>
                )}
                <button 
                  onClick={() => handleDownload(selectedGuide.title)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
                <button 
                  onClick={() => setShowGuideModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
