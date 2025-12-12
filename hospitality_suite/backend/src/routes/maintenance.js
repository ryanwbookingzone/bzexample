import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

let workOrders = [
  { id: '1', workOrder: 'WO-001', location: 'Room 101', issue: 'AC not cooling', priority: 'high', status: 'in-progress', assignedTo: 'Mike Johnson' },
  { id: '2', workOrder: 'WO-002', location: 'Lobby', issue: 'Light fixture out', priority: 'medium', status: 'pending', assignedTo: 'Unassigned' }
];

router.get('/workorders', authenticate, (req, res) => {
  const { status, priority } = req.query;
  let filtered = workOrders;
  if (status) filtered = filtered.filter(wo => wo.status === status);
  if (priority) filtered = filtered.filter(wo => wo.priority === priority);
  res.json({ success: true, count: filtered.length, data: filtered });
});

router.post('/workorders', authenticate, (req, res) => {
  const newWO = { id: String(workOrders.length + 1), workOrder: `WO-${String(workOrders.length + 1).padStart(3, '0')}`, ...req.body, status: 'pending' };
  workOrders.push(newWO);
  res.status(201).json({ success: true, data: newWO });
});

export default router;

