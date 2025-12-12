/**
 * Application Configuration
 * Update these values for your environment
 */

export const config = {
  // Frappe Backend URL
  frappeUrl: process.env.NEXT_PUBLIC_FRAPPE_URL || 'http://localhost:8000',
  
  // Application Info
  appName: 'Hospitality ERP',
  appVersion: '1.0.0',
  
  // API Settings
  apiTimeout: 30000, // 30 seconds
  
  // Feature Flags
  features: {
    pos: true,
    reservations: true,
    frontDesk: true,
    housekeeping: true,
    inventory: true,
    reports: true,
  },
};

export default config;

