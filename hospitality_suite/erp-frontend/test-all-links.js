// Comprehensive Link Testing Script
const links = [
  // PUBLIC
  { section: 'PUBLIC', name: 'Home', url: '/' },
  
  // FRONT DESK
  { section: 'FRONT_DESK', name: 'Check-in', url: '/frontdesk/checkin' },
  { section: 'FRONT_DESK', name: 'Guest Folios', url: '/frontdesk/folios' },
  { section: 'FRONT_DESK', name: 'Room Status', url: '/frontdesk/rooms' },
  { section: 'FRONT_DESK', name: 'Reservations', url: '/reservations' },
  
  // HOSPITALITY
  { section: 'HOSPITALITY', name: 'Experience Builder', url: '/experience-builder' },
  { section: 'HOSPITALITY', name: 'Guest Experience', url: '/guest-experience' },
  { section: 'HOSPITALITY', name: 'Unified Schedule', url: '/unified-schedule' },
  { section: 'HOSPITALITY', name: 'Unified POS', url: '/unified-pos' },
  { section: 'HOSPITALITY', name: 'Bookings', url: '/bookings' },
  { section: 'HOSPITALITY', name: 'Calendar View', url: '/bookings/calendar' },
  { section: 'HOSPITALITY', name: 'Events', url: '/events' },
  { section: 'HOSPITALITY', name: 'Customers', url: '/customers' },
  { section: 'HOSPITALITY', name: 'Staff', url: '/staff' },
  { section: 'HOSPITALITY', name: 'Maintenance', url: '/maintenance' },
  { section: 'HOSPITALITY', name: 'Analytics', url: '/analytics' },
  { section: 'HOSPITALITY', name: 'Reports', url: '/reports' },
  { section: 'HOSPITALITY', name: 'Waitlist', url: '/waitlist' },
  { section: 'HOSPITALITY', name: 'Multi-Venue', url: '/multi-venue' },
  { section: 'HOSPITALITY', name: 'Rewards', url: '/rewards' },
  { section: 'HOSPITALITY', name: 'GameCard System', url: '/gamecard' },
  { section: 'HOSPITALITY', name: 'POS System', url: '/pos' },
  { section: 'HOSPITALITY', name: 'Kitchen Display', url: '/kds' },
  { section: 'HOSPITALITY', name: 'Venue Map', url: '/venue-map' },
  { section: 'HOSPITALITY', name: 'Customer Portal', url: '/customer-portal' },
  
  // CINEMA
  { section: 'CINEMA', name: 'Cinema Dashboard', url: '/cinema' },
  { section: 'CINEMA', name: 'Movies', url: '/cinema/movies' },
  { section: 'CINEMA', name: 'Shows', url: '/cinema/shows' },
  { section: 'CINEMA', name: 'Seat Selection', url: '/cinema/seat-selection' },
  
  // ACCOUNTING
  { section: 'ACCOUNTING', name: 'Dashboard', url: '/accounts' },
  { section: 'ACCOUNTING', name: 'Chart of Accounts', url: '/accounts/chart-of-accounts' },
  { section: 'ACCOUNTING', name: 'Journal Entry', url: '/accounts/journal-entries' },
  { section: 'ACCOUNTING', name: 'Finance Dashboard', url: '/finance' },
  { section: 'ACCOUNTING', name: 'Transactions', url: '/finance/transactions' },
  { section: 'ACCOUNTING', name: 'Adjustments', url: '/finance/adjustments' },
  
  // Add remaining sections...
  { section: 'HOTEL', name: 'Front Desk', url: '/frontdesk' },
  { section: 'HOTEL', name: 'Housekeeping', url: '/housekeeping' },
];

console.log('Total links to test:', links.length);
console.log(JSON.stringify(links, null, 2));

