import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

let tasks = [
  { id: '1', roomNumber: '101', type: 'checkout', assignedTo: 'Maria Garcia', priority: 'high', status: 'pending', dueTime: new Date(Date.now() + 3600000).toISOString() },
  { id: '2', roomNumber: '205', type: 'stayover', assignedTo: 'John Smith', priority: 'medium', status: 'in-progress', dueTime: new Date(Date.now() + 7200000).toISOString() },
  { id: '3', roomNumber: '312', type: 'vacant', assignedTo: 'Lisa Chen', priority: 'low', status: 'completed', dueTime: new Date(Date.now() - 1800000).toISOString() }
];

router.get('/tasks', authenticate, (req, res) => {
  const { status } = req.query;
  let filtered = status ? tasks.filter(t => t.status === status) : tasks;
  res.json({ success: true, count: filtered.length, data: filtered });
});

router.post('/tasks', authenticate, (req, res) => {
  const newTask = { id: String(tasks.length + 1), ...req.body, status: 'pending' };
  tasks.push(newTask);
  res.status(201).json({ success: true, data: newTask });
});

router.put('/tasks/:id', authenticate, (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Task not found' });
  tasks[index] = { ...tasks[index], ...req.body };
  res.json({ success: true, data: tasks[index] });
});

export default router;

