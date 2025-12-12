import { MetadataRoute } from 'next';

/**
 * PWA Manifest Configuration
 * Next.js 14 App Router format
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BookingZone - Hospitality Management',
    short_name: 'BookingZone',
    description: 'Modern hospitality management system with POS, reservations, and ERP features',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#3b82f6',
    orientation: 'portrait-primary',
    icons: [],
    categories: ['business', 'productivity'],
    shortcuts: [
      {
        name: 'New Booking',
        short_name: 'New',
        description: 'Create a new booking',
        url: '/bookings/new',
      },
      {
        name: 'Dashboard',
        short_name: 'Home',
        description: 'View dashboard',
        url: '/',
      },
    ],
  };
}

