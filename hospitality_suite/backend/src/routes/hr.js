import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

let employees = [
  { id: '1', name: 'John Smith', department: 'Front Desk', position: 'Manager', status: 'active', hireDate: '2020-01-15', salary: 65000 },
  { id: '2', name: 'Maria Garcia', department: 'Housekeeping', position: 'Supervisor', status: 'active', hireDate: '2019-05-20', salary: 45000 }
];

router.get('/employees', authenticate, (req, res) => {
  const { department, status } = req.query;
  let filtered = employees;
  if (department) filtered = filtered.filter(e => e.department === department);
  if (status) filtered = filtered.filter(e => e.status === status);
  res.json({ success: true, count: filtered.length, data: filtered });
});

router.post('/employees', authenticate, (req, res) => {
  const newEmp = { id: String(employees.length + 1), ...req.body, status: 'active' };
  employees.push(newEmp);
  res.status(201).json({ success: true, data: newEmp });
});

export default router;

