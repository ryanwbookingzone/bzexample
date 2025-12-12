// Realistic seed data based on industry research from Main Event, Dave & Buster's, Bowl.com, Lucky Strike, etc.

export const REALISTIC_VENUES = [
  // Bowling Lanes
  ...Array.from({ length: 24 }, (_, i) => ({
    id: `lane-${i + 1}`,
    name: `Lane ${i + 1}`,
    type: 'BOWLING_LANE',
    capacity: 8,
    hourlyRate: 45,
    status: Math.random() > 0.7 ? 'OCCUPIED' : 'AVAILABLE',
  })),
  // Party Rooms
  { id: 'party-a', name: 'Party Room A', type: 'PARTY_ROOM', capacity: 30, hourlyRate: 150, status: 'AVAILABLE' },
  { id: 'party-b', name: 'Party Room B', type: 'PARTY_ROOM', capacity: 50, hourlyRate: 250, status: 'AVAILABLE' },
  { id: 'party-vip', name: 'VIP Party Suite', type: 'PARTY_ROOM', capacity: 75, hourlyRate: 400, status: 'AVAILABLE' },
  // Arcade Zones
  { id: 'arcade-main', name: 'Main Arcade', type: 'ARCADE', capacity: 100, hourlyRate: 0, status: 'AVAILABLE' },
  { id: 'arcade-vr', name: 'VR Zone', type: 'VR_ZONE', capacity: 12, hourlyRate: 25, status: 'AVAILABLE' },
];

export const REALISTIC_ADDON_ITEMS = [
  // Equipment
  { id: 'shoes', name: 'Bowling Shoe Rental', category: 'Equipment', basePrice: 5.50, taxRate: 0.08, stockQty: 200, pricingType: 'ONE_TIME' },
  { id: 'bumpers', name: 'Lane Bumpers', category: 'Equipment', basePrice: 3.00, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'arcade-card', name: 'Arcade Power Card $20', category: 'Equipment', basePrice: 20.00, taxRate: 0, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'arcade-card-50', name: 'Arcade Power Card $50', category: 'Equipment', basePrice: 50.00, taxRate: 0, stockQty: null, pricingType: 'ONE_TIME' },
  
  // Food - Pizza
  { id: 'pizza-cheese', name: 'Large Cheese Pizza', category: 'Food', basePrice: 16.99, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'pizza-pepperoni', name: 'Large Pepperoni Pizza', category: 'Food', basePrice: 18.99, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'pizza-supreme', name: 'Large Supreme Pizza', category: 'Food', basePrice: 21.99, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'pizza-veggie', name: 'Large Veggie Pizza', category: 'Food', basePrice: 19.99, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  
  // Food - Appetizers
  { id: 'wings', name: 'Buffalo Wings (12pc)', category: 'Food', basePrice: 14.99, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'nachos', name: 'Loaded Nachos', category: 'Food', basePrice: 12.99, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'mozzsticks', name: 'Mozzarella Sticks (8pc)', category: 'Food', basePrice: 9.99, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'sliders', name: 'Mini Sliders (6pc)', category: 'Food', basePrice: 13.99, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  
  // Beverages
  { id: 'soda-pitcher', name: 'Soda Pitcher', category: 'Beverage', basePrice: 8.99, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'water-bottle', name: 'Bottled Water', category: 'Beverage', basePrice: 2.50, taxRate: 0.08, stockQty: 500, pricingType: 'ONE_TIME' },
  { id: 'juice-box', name: 'Kids Juice Box', category: 'Beverage', basePrice: 2.00, taxRate: 0.08, stockQty: 300, pricingType: 'ONE_TIME' },
  
  // Party Supplies
  { id: 'birthday-package', name: 'Birthday Decoration Package', category: 'Party Supplies', basePrice: 35.00, taxRate: 0.08, stockQty: 25, pricingType: 'ONE_TIME' },
  { id: 'cake-basic', name: 'Basic Birthday Cake', category: 'Party Supplies', basePrice: 45.00, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'cake-custom', name: 'Custom Birthday Cake', category: 'Party Supplies', basePrice: 75.00, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
  { id: 'party-favors', name: 'Party Favor Bags (10pc)', category: 'Party Supplies', basePrice: 25.00, taxRate: 0.08, stockQty: 50, pricingType: 'ONE_TIME' },
  
  // Time Extensions
  { id: 'extra-hour', name: 'Extra Hour', category: 'Time Extension', basePrice: 45.00, taxRate: 0.08, stockQty: null, pricingType: 'PER_HOUR' },
  { id: 'extra-30min', name: 'Extra 30 Minutes', category: 'Time Extension', basePrice: 25.00, taxRate: 0.08, stockQty: null, pricingType: 'ONE_TIME' },
];

export const REALISTIC_SERVICES = [
  { id: 'bowling', name: 'Bowling', category: 'Entertainment', basePrice: 45, duration: '1 hour', maxGuests: 8, description: 'Lane rental for up to 8 guests' },
  { id: 'bowling-2hr', name: 'Bowling (2 Hours)', category: 'Entertainment', basePrice: 80, duration: '2 hours', maxGuests: 8, description: 'Extended lane rental' },
  { id: 'arcade-pass', name: 'Arcade Pass', category: 'Entertainment', basePrice: 15, duration: '1 hour', maxGuests: 1, description: 'Unlimited arcade games for 1 hour' },
  { id: 'vr-session', name: 'VR Experience', category: 'Entertainment', basePrice: 25, duration: '30 minutes', maxGuests: 1, description: 'Virtual reality gaming session' },
  { id: 'laser-tag', name: 'Laser Tag', category: 'Entertainment', basePrice: 12, duration: '15 minutes', maxGuests: 20, description: 'Per person laser tag game' },
];

export const REALISTIC_PARTY_PACKAGES = [
  {
    id: 'bronze',
    name: 'Bronze Party Package',
    price: 299,
    guestCount: 10,
    duration: '2 hours',
    includes: ['2 hours bowling', 'Shoe rentals', '1 large pizza', 'Pitcher of soda', 'Party room'],
  },
  {
    id: 'silver',
    name: 'Silver Party Package',
    price: 449,
    guestCount: 15,
    duration: '2 hours',
    includes: ['2 hours bowling', 'Shoe rentals', '2 large pizzas', 'Wings appetizer', '2 pitchers of soda', 'Party room', 'Birthday decorations'],
  },
  {
    id: 'gold',
    name: 'Gold Party Package',
    price: 699,
    guestCount: 20,
    duration: '3 hours',
    includes: ['3 hours bowling', 'Shoe rentals', '3 large pizzas', 'Wings + Nachos', '3 pitchers of soda', 'VIP party room', 'Decorations', 'Basic birthday cake', 'Party favors'],
  },
  {
    id: 'platinum',
    name: 'Platinum Party Package',
    price: 999,
    guestCount: 30,
    duration: '3 hours',
    includes: ['3 hours bowling', 'Shoe rentals', '$100 arcade credit', '4 large pizzas', 'Full appetizer spread', 'Unlimited soft drinks', 'VIP suite', 'Premium decorations', 'Custom cake', 'Party favors', 'Dedicated host'],
  },
];

export const REALISTIC_GIFT_CARDS = [
  { denomination: 25, description: 'Perfect for a quick game' },
  { denomination: 50, description: 'Great for families' },
  { denomination: 100, description: 'Birthday gift favorite' },
  { denomination: 250, description: 'Ultimate entertainment package' },
  { denomination: 500, description: 'Corporate events & parties' },
];

export const REALISTIC_MEMBERSHIPS = [
  {
    id: 'silver',
    name: 'Silver Membership',
    price: 29.99,
    interval: 'monthly',
    benefits: ['10% off all bookings', 'Free shoe rentals', 'Priority booking', 'Birthday reward'],
  },
  {
    id: 'gold',
    name: 'Gold Membership',
    price: 49.99,
    interval: 'monthly',
    benefits: ['20% off all bookings', 'Free shoe rentals', 'Priority + VIP lane access', '2 free birthday parties/year', 'Free arcade card ($20/month)'],
  },
  {
    id: 'platinum',
    name: 'Platinum Membership',
    price: 99.99,
    interval: 'monthly',
    benefits: ['30% off all bookings', 'Free shoe rentals', 'Unlimited VIP access', '4 free birthday parties/year', 'Free arcade card ($50/month)', 'Private party room access', 'Guest passes (4/month)'],
  },
];

export const REALISTIC_PROMO_CODES = [
  { code: 'WELCOME10', discount: 10, type: 'PERCENTAGE', description: 'New customer discount' },
  { code: 'SUMMER25', discount: 25, type: 'PERCENTAGE', description: 'Summer special' },
  { code: 'FAMILY20', discount: 20, type: 'FIXED', description: '$20 off family packages' },
  { code: 'EARLYBIRD', discount: 15, type: 'PERCENTAGE', description: 'Weekday morning discount' },
  { code: 'BIRTHDAY50', discount: 50, type: 'FIXED', description: 'Birthday month special' },
];

export const REALISTIC_OUTLETS = [
  {
    id: 'main',
    name: 'Main Event Downtown',
    address: '123 Main Street',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90001',
    phone: '(555) 123-4567',
    email: 'downtown@mainevent.com',
    hours: {
      monday: '11:00 AM - 11:00 PM',
      tuesday: '11:00 AM - 11:00 PM',
      wednesday: '11:00 AM - 11:00 PM',
      thursday: '11:00 AM - 12:00 AM',
      friday: '11:00 AM - 2:00 AM',
      saturday: '10:00 AM - 2:00 AM',
      sunday: '10:00 AM - 10:00 PM',
    },
    features: ['24 bowling lanes', 'Full arcade', 'Restaurant', '6 party rooms', 'VR zone', 'Laser tag'],
  },
  {
    id: 'west',
    name: 'Main Event Westside',
    address: '456 West Avenue',
    city: 'Santa Monica',
    state: 'CA',
    zip: '90402',
    phone: '(555) 234-5678',
    email: 'westside@mainevent.com',
    hours: {
      monday: '12:00 PM - 10:00 PM',
      tuesday: '12:00 PM - 10:00 PM',
      wednesday: '12:00 PM - 10:00 PM',
      thursday: '12:00 PM - 11:00 PM',
      friday: '12:00 PM - 1:00 AM',
      saturday: '10:00 AM - 1:00 AM',
      sunday: '10:00 AM - 9:00 PM',
    },
    features: ['16 bowling lanes', 'Arcade', 'Sports bar', '4 party rooms', 'Billiards'],
  },
];

export const REALISTIC_STAFF_ROLES = [
  { id: 'admin', name: 'Administrator', permissions: ['all'] },
  { id: 'manager', name: 'General Manager', permissions: ['bookings', 'staff', 'reports', 'inventory'] },
  { id: 'frontdesk', name: 'Front Desk', permissions: ['bookings', 'customers', 'checkin'] },
  { id: 'kds', name: 'Kitchen Staff', permissions: ['orders', 'kitchen'] },
  { id: 'server', name: 'Server', permissions: ['orders', 'pos'] },
];

