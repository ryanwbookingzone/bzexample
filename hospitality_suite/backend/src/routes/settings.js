import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

let propertySettings = {
  id: '1',
  name: 'Grand Hotel & Resort',
  address: '123 Main Street',
  city: 'San Francisco',
  state: 'CA',
  zip: '94102',
  phone: '555-0100',
  email: 'info@grandhotel.com',
  website: 'www.grandhotel.com',
  timezone: 'America/Los_Angeles',
  currency: 'USD',
  language: 'en'
};

// Venues list for the Universal Venue System
let venues = [
  {
    id: 'v1',
    name: 'Neon Lanes & Lounge',
    type: 'bowling',
    rating: 4.8,
    priceRange: '$$',
    distance: '0.8 mi',
    nextAvailable: 'Tonight, 7:30 PM',
    imageUrl: '/images/venues/bowling-neon.jpg',
    features: ['VIP Lanes', 'Craft Cocktails', 'Live DJ']
  },
  {
    id: 'v2',
    name: 'CyberVerse VR Arena',
    type: 'vr',
    rating: 4.9,
    priceRange: '$$$',
    distance: '1.2 mi',
    nextAvailable: 'Tonight, 8:00 PM',
    imageUrl: '/images/venues/vr-arena.jpg',
    features: ['Free Roam', 'Haptic Suits', '4-Player Co-op']
  },
  {
    id: 'v3',
    name: 'GastroCade',
    type: 'arcade',
    rating: 4.6,
    priceRange: '$$',
    distance: '2.5 mi',
    nextAvailable: 'Walk-ins Only',
    imageUrl: '/images/venues/arcade-bar.jpg',
    features: ['Retro Games', 'Craft Beer', 'Rooftop Patio']
  },
  {
    id: 'v4',
    name: 'Luxury Cinema Suites',
    type: 'cinema',
    rating: 4.9,
    priceRange: '$$$$',
    distance: '3.0 mi',
    nextAvailable: 'Tonight, 6:45 PM',
    imageUrl: '/images/venues/cinema-luxe.jpg',
    features: ['Reclining Seats', 'At-Seat Service', 'Dolby Atmos']
  }
];

router.get('/property', authenticate, (req, res) => {
  res.json({ success: true, data: propertySettings });
});

router.put('/property', authenticate, authorize('admin'), (req, res) => {
  propertySettings = { ...propertySettings, ...req.body };
  res.json({ success: true, data: propertySettings });
});

// New Endpoint: Get All Venues
router.get('/venues', (req, res) => {
  // Public endpoint for the agent (or add authentication if needed)
  res.json({ success: true, data: venues });
});

export default router;
