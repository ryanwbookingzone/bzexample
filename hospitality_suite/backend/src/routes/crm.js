import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

let guests = [
  { id: '1', name: 'John Smith', email: 'john@email.com', phone: '555-0101', tier: 'Gold', visits: 15, ltv: 12500, lastVisit: '2025-11-10' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '555-0102', tier: 'Platinum', visits: 32, ltv: 45000, lastVisit: '2025-11-14' }
];

router.get('/guests', authenticate, (req, res) => {
  const { tier, search } = req.query;
  let filtered = guests;
  if (tier) filtered = filtered.filter(g => g.tier === tier);
  if (search) filtered = filtered.filter(g => g.name.toLowerCase().includes(search.toLowerCase()) || g.email.toLowerCase().includes(search.toLowerCase()));
  res.json({ success: true, count: filtered.length, data: filtered });
});

router.get('/guests/:id', authenticate, (req, res) => {
  const guest = guests.find(g => g.id === req.params.id);
  if (!guest) return res.status(404).json({ success: false, error: 'Guest not found' });
  res.json({ success: true, data: guest });
});

router.post('/guests', authenticate, (req, res) => {
  const newGuest = { id: String(guests.length + 1), ...req.body, visits: 0, ltv: 0 };
  guests.push(newGuest);
  res.status(201).json({ success: true, data: newGuest });
});

router.put('/guests/:id', authenticate, (req, res) => {
  const index = guests.findIndex(g => g.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Guest not found' });
  guests[index] = { ...guests[index], ...req.body };
  res.json({ success: true, data: guests[index] });
});

export default router;

