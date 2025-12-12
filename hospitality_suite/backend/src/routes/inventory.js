import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

let items = [
  { id: '1', sku: 'INV-001', name: 'Bed Sheets (Queen)', category: 'Linens', quantity: 150, reorderPoint: 50, price: 45.00, status: 'in-stock' },
  { id: '2', sku: 'INV-002', name: 'Towels (Bath)', category: 'Linens', quantity: 25, reorderPoint: 75, price: 12.00, status: 'low-stock' },
  { id: '3', sku: 'INV-003', name: 'Shampoo Bottles', category: 'Toiletries', quantity: 5, reorderPoint: 100, price: 3.50, status: 'critical' }
];

router.get('/items', authenticate, (req, res) => {
  const { category, status } = req.query;
  let filtered = items;
  if (category) filtered = filtered.filter(i => i.category === category);
  if (status) filtered = filtered.filter(i => i.status === status);
  res.json({ success: true, count: filtered.length, data: filtered });
});

router.post('/items', authenticate, (req, res) => {
  const newItem = { id: String(items.length + 1), sku: `INV-${String(items.length + 1).padStart(3, '0')}`, ...req.body };
  items.push(newItem);
  res.status(201).json({ success: true, data: newItem });
});

router.put('/items/:id', authenticate, (req, res) => {
  const index = items.findIndex(i => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Item not found' });
  items[index] = { ...items[index], ...req.body };
  res.json({ success: true, data: items[index] });
});

export default router;

