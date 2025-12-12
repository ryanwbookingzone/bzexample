import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/occupancy', authenticate, (req, res) => {
  const data = {
    currentOccupancy: 85,
    totalRooms: 120,
    occupiedRooms: 102,
    availableRooms: 18,
    adr: 250,
    revpar: 212
  };
  res.json({ success: true, data });
});

router.get('/revenue', authenticate, (req, res) => {
  const data = {
    daily: { rooms: 25000, fb: 8500, other: 2500, total: 36000 },
    monthly: { rooms: 750000, fb: 255000, other: 75000, total: 1080000 },
    ytd: { rooms: 8250000, fb: 2805000, other: 825000, total: 11880000 }
  };
  res.json({ success: true, data });
});

router.get('/flash', authenticate, (req, res) => {
  const data = {
    date: new Date().toISOString().split('T')[0],
    occupancy: 85,
    adr: 250,
    revpar: 212,
    roomRevenue: 25000,
    fbRevenue: 8500,
    totalRevenue: 36000,
    arrivals: 12,
    departures: 8,
    stayovers: 90
  };
  res.json({ success: true, data });
});

export default router;

