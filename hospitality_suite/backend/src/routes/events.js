import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

let events = [
  { id: '1', name: 'Smith Wedding', type: 'Wedding', date: '2025-12-15', guests: 150, status: 'confirmed', revenue: 25000 },
  { id: '2', name: 'Tech Conference', type: 'Corporate', date: '2025-11-20', guests: 200, status: 'tentative', revenue: 35000 }
];

router.get('/bookings', authenticate, (req, res) => {
  const { status, type } = req.query;
  let filtered = events;
  if (status) filtered = filtered.filter(e => e.status === status);
  if (type) filtered = filtered.filter(e => e.type === type);
  res.json({ success: true, count: filtered.length, data: filtered });
});

router.post('/bookings', authenticate, (req, res) => {
  const newEvent = { id: String(events.length + 1), ...req.body, status: 'tentative' };
  events.push(newEvent);
  res.status(201).json({ success: true, data: newEvent });
});

export default router;

