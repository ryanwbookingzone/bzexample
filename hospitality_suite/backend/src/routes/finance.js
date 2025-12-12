import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

let transactions = [
  { id: '1', date: '2025-11-16', type: 'Revenue', account: '4000', description: 'Room Revenue', debit: 0, credit: 5000, balance: 5000 },
  { id: '2', date: '2025-11-16', type: 'Expense', account: '6100', description: 'Utilities', debit: 1200, credit: 0, balance: 3800 }
];

router.get('/transactions', authenticate, (req, res) => {
  const { type, startDate, endDate } = req.query;
  let filtered = transactions;
  if (type) filtered = filtered.filter(t => t.type === type);
  if (startDate) filtered = filtered.filter(t => t.date >= startDate);
  if (endDate) filtered = filtered.filter(t => t.date <= endDate);
  res.json({ success: true, count: filtered.length, data: filtered });
});

router.post('/transactions', authenticate, (req, res) => {
  const newTxn = { id: String(transactions.length + 1), ...req.body, date: req.body.date || new Date().toISOString().split('T')[0] };
  transactions.push(newTxn);
  res.status(201).json({ success: true, data: newTxn });
});

export default router;

