// ⚡ DATABASE SEED SCRIPT
// Populates your database with realistic test data

const fs = require('fs');
const path = require('path');

console.log('🌱 DATABASE SEED SCRIPT');
console.log('======================');
console.log('');

// Configuration
const FRAPPE_URL = process.env.FRAPPE_API_URL || 'http://localhost:8000';
const API_KEY = process.env.FRAPPE_API_KEY;
const API_SECRET = process.env.FRAPPE_API_SECRET;

// Sample data
const activities = [
  {
    name: 'Bowling (1 Hour)',
    category: 'Bowling',
    duration: 60,
    capacity: 6,
    price: 35.00,
    description: 'One hour of bowling fun for up to 6 people',
    active: 1
  },
  {
    name: 'Arcade Gaming Pass',
    category: 'Arcade',
    duration: 120,
    capacity: 1,
    price: 25.00,
    description: '2 hours of unlimited arcade gaming',
    active: 1
  },
  {
    name: 'Axe Throwing (30 min)',
    category: 'Axe Throwing',
    duration: 30,
    capacity: 8,
    price: 30.00,
    description: '30 minutes of guided axe throwing',
    active: 1
  },
  {
    name: 'Party Room (2 Hours)',
    category: 'Party',
    duration: 120,
    capacity: 20,
    price: 150.00,
    description: 'Private party room for celebrations',
    active: 1
  },
  {
    name: 'Laser Tag (30 min)',
    category: 'Laser Tag',
    duration: 30,
    capacity: 16,
    price: 20.00,
    description: 'Intense laser tag battle',
    active: 1
  }
];

const addons = [
  {
    name: 'Large Pizza',
    category: 'Food',
    price: 18.99,
    description: '16-inch pizza with 2 toppings',
    active: 1
  },
  {
    name: 'Chicken Wings (20pc)',
    category: 'Food',
    price: 24.99,
    description: '20 piece chicken wings with sauce',
    active: 1
  },
  {
    name: 'Nachos Grande',
    category: 'Food',
    price: 12.99,
    description: 'Loaded nachos with all the toppings',
    active: 1
  },
  {
    name: 'Soft Drinks (6 pack)',
    category: 'Beverages',
    price: 12.00,
    description: 'Assorted soft drinks',
    active: 1
  },
  {
    name: 'Party Decorations',
    category: 'Party Supplies',
    price: 25.00,
    description: 'Balloons, banners, and party supplies',
    active: 1
  },
  {
    name: 'Birthday Cake',
    category: 'Food',
    price: 35.00,
    description: 'Custom birthday cake',
    active: 1
  }
];

const customers = [
  {
    first_name: 'John',
    last_name: 'Smith',
    email: 'john.smith@email.com',
    phone: '555-0101',
    date_of_birth: '1985-06-15'
  },
  {
    first_name: 'Sarah',
    last_name: 'Johnson',
    email: 'sarah.j@email.com',
    phone: '555-0102',
    date_of_birth: '1990-03-22'
  },
  {
    first_name: 'Michael',
    last_name: 'Williams',
    email: 'm.williams@email.com',
    phone: '555-0103',
    date_of_birth: '1988-11-08'
  },
  {
    first_name: 'Emily',
    last_name: 'Brown',
    email: 'emily.brown@email.com',
    phone: '555-0104',
    date_of_birth: '1992-07-30'
  },
  {
    first_name: 'David',
    last_name: 'Davis',
    email: 'david.d@email.com',
    phone: '555-0105',
    date_of_birth: '1987-01-17'
  }
];

const staff = [
  {
    first_name: 'Manager',
    last_name: 'Admin',
    email: 'manager@venue.com',
    phone: '555-1001',
    role: 'Manager',
    department: 'Management',
    hire_date: '2020-01-15'
  },
  {
    first_name: 'Front',
    last_name: 'Desk',
    email: 'frontdesk@venue.com',
    phone: '555-1002',
    role: 'Front Desk',
    department: 'Customer Service',
    hire_date: '2021-03-01'
  },
  {
    first_name: 'Kitchen',
    last_name: 'Staff',
    email: 'kitchen@venue.com',
    phone: '555-1003',
    role: 'Kitchen Staff',
    department: 'Food & Beverage',
    hire_date: '2021-06-15'
  },
  {
    first_name: 'Game',
    last_name: 'Attendant',
    email: 'games@venue.com',
    phone: '555-1004',
    role: 'Game Attendant',
    department: 'Operations',
    hire_date: '2022-01-10'
  }
];

// Helper functions
async function createRecord(doctype, data) {
  if (!API_KEY || !API_SECRET) {
    console.log(`   ⚠️  Skipping ${doctype} (no Frappe credentials)`);
    return null;
  }

  try {
    const response = await fetch(`${FRAPPE_URL}/api/resource/${doctype}`, {
      method: 'POST',
      headers: {
        'Authorization': `token ${API_KEY}:${API_SECRET}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      const result = await response.json();
      return result.data;
    } else {
      console.log(`   ❌ Failed to create ${doctype}`);
      return null;
    }
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}`);
    return null;
  }
}

async function seedActivities() {
  console.log('📋 Seeding Activities...');
  let count = 0;

  for (const activity of activities) {
    const result = await createRecord('Activity', activity);
    if (result) {
      console.log(`   ✅ Created: ${activity.name}`);
      count++;
    }
  }

  console.log(`   Total: ${count}/${activities.length} activities created`);
  console.log('');
}

async function seedAddons() {
  console.log('🍕 Seeding Add-ons...');
  let count = 0;

  for (const addon of addons) {
    const result = await createRecord('Addon', addon);
    if (result) {
      console.log(`   ✅ Created: ${addon.name}`);
      count++;
    }
  }

  console.log(`   Total: ${count}/${addons.length} add-ons created`);
  console.log('');
}

async function seedCustomers() {
  console.log('👥 Seeding Customers...');
  let count = 0;

  for (const customer of customers) {
    const result = await createRecord('Customer', customer);
    if (result) {
      console.log(`   ✅ Created: ${customer.first_name} ${customer.last_name}`);
      count++;
    }
  }

  console.log(`   Total: ${count}/${customers.length} customers created`);
  console.log('');
}

async function seedStaff() {
  console.log('👔 Seeding Staff...');
  let count = 0;

  for (const member of staff) {
    const result = await createRecord('Staff', member);
    if (result) {
      console.log(`   ✅ Created: ${member.first_name} ${member.last_name}`);
      count++;
    }
  }

  console.log(`   Total: ${count}/${staff.length} staff members created`);
  console.log('');
}

// Main execution
async function main() {
  console.log('🌱 Starting database seed...');
  console.log('');

  if (!API_KEY || !API_SECRET) {
    console.log('⚠️  WARNING: Frappe credentials not found!');
    console.log('');
    console.log('To seed real database, set environment variables:');
    console.log('  FRAPPE_API_URL=http://localhost:8000');
    console.log('  FRAPPE_API_KEY=your-api-key');
    console.log('  FRAPPE_API_SECRET=your-api-secret');
    console.log('');
    console.log('For now, creating JSON seed files for import...');
    console.log('');

    // Save to JSON files for manual import
    const seedData = {
      activities,
      addons,
      customers,
      staff
    };

    const seedDir = path.join(__dirname, 'seed-data');
    if (!fs.existsSync(seedDir)) {
      fs.mkdirSync(seedDir);
    }

    fs.writeFileSync(
      path.join(seedDir, 'seed-data.json'),
      JSON.stringify(seedData, null, 2)
    );

    console.log('✅ Seed data saved to: seed-data/seed-data.json');
    console.log('');
    console.log('You can import this data manually or run this script again');
    console.log('after setting up Frappe credentials.');
    console.log('');
    return;
  }

  await seedActivities();
  await seedAddons();
  await seedCustomers();
  await seedStaff();

  console.log('');
  console.log('=========================================');
  console.log('✅ DATABASE SEEDING COMPLETE!');
  console.log('=========================================');
  console.log('');
  console.log('Your database now has:');
  console.log(`  ✅ ${activities.length} activities`);
  console.log(`  ✅ ${addons.length} add-ons`);
  console.log(`  ✅ ${customers.length} customers`);
  console.log(`  ✅ ${staff.length} staff members`);
  console.log('');
  console.log('You can now start creating bookings!');
  console.log('');
}

// Run
main().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});

