import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

let orders = [
  { id: '1', orderNumber: 'ORD-001', customerName: 'John Smith', tableNumber: 'Table 5', location: 'Restaurant', orderTime: new Date().toISOString(), itemCount: 3, total: 45.99, status: 'preparing' },
  { id: '2', orderNumber: 'ORD-002', tableNumber: 'Table 12', location: 'Restaurant', orderTime: new Date(Date.now() - 900000).toISOString(), itemCount: 5, total: 78.50, status: 'pending' }
];

router.get('/orders', authenticate, (req, res) => {
  const { status } = req.query;
  let filtered = status ? orders.filter(o => o.status === status) : orders;
  res.json({ success: true, count: filtered.length, data: filtered });
});

router.post('/orders', authenticate, (req, res) => {
  const newOrder = { id: String(orders.length + 1), orderNumber: `ORD-${String(orders.length + 1).padStart(3, '0')}`, ...req.body, orderTime: new Date().toISOString(), status: 'pending' };
  orders.push(newOrder);
  res.status(201).json({ success: true, data: newOrder });
});

router.put('/orders/:id', authenticate, (req, res) => {
  const index = orders.findIndex(o => o.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Order not found' });
  orders[index] = { ...orders[index], ...req.body };
  res.json({ success: true, data: orders[index] });
});

export default router;

