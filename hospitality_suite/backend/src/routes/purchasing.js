import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

let pos = [
  { id: '1', poNumber: 'PO-001', vendor: 'Linen Supply Co', items: 5, total: 2500, date: '2025-11-10', status: 'approved' },
  { id: '2', poNumber: 'PO-002', vendor: 'Food Distributors Inc', items: 12, total: 8500, date: '2025-11-14', status: 'pending' }
];

router.get('/pos', authenticate, (req, res) => {
  const { status } = req.query;
  let filtered = status ? pos.filter(p => p.status === status) : pos;
  res.json({ success: true, count: filtered.length, data: filtered });
});

router.post('/pos', authenticate, (req, res) => {
  const newPO = { id: String(pos.length + 1), poNumber: `PO-${String(pos.length + 1).padStart(3, '0')}`, ...req.body, status: 'pending' };
  pos.push(newPO);
  res.status(201).json({ success: true, data: newPO });
});

export default router;

