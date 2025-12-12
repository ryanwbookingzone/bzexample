import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Mock data - Guest Folios
let folios = [
  {
    id: '1',
    folioNumber: 'F-2025-001',
    guestName: 'John Smith',
    roomNumber: '101',
    checkIn: '2025-11-15T14:00:00Z',
    checkOut: '2025-11-18T11:00:00Z',
    totalCharges: 750.00,
    totalPayments: 500.00,
    balance: 250.00,
    status: 'open',
    charges: [
      { date: '2025-11-15', description: 'Room Charge', amount: 250.00 },
      { date: '2025-11-16', description: 'Room Charge', amount: 250.00 },
      { date: '2025-11-17', description: 'Restaurant', amount: 150.00 },
      { date: '2025-11-17', description: 'Minibar', amount: 100.00 }
    ],
    payments: [
      { date: '2025-11-15', method: 'Credit Card', amount: 500.00 }
    ]
  },
  {
    id: '2',
    folioNumber: 'F-2025-002',
    guestName: 'Sarah Johnson',
    roomNumber: '205',
    checkIn: '2025-11-14T15:00:00Z',
    checkOut: '2025-11-17T10:00:00Z',
    totalCharges: 1200.00,
    totalPayments: 1200.00,
    balance: 0.00,
    status: 'settled',
    charges: [
      { date: '2025-11-14', description: 'Room Charge', amount: 350.00 },
      { date: '2025-11-15', description: 'Room Charge', amount: 350.00 },
      { date: '2025-11-16', description: 'Room Charge', amount: 350.00 },
      { date: '2025-11-16', description: 'Spa Services', amount: 150.00 }
    ],
    payments: [
      { date: '2025-11-17', method: 'Credit Card', amount: 1200.00 }
    ]
  }
];

// GET all folios
router.get('/folios', authenticate, (req, res) => {
  const { status } = req.query;
  let filtered = status ? folios.filter(f => f.status === status) : folios;
  res.json({ success: true, count: filtered.length, data: filtered });
});

// GET single folio
router.get('/folios/:id', authenticate, (req, res) => {
  const folio = folios.find(f => f.id === req.params.id);
  if (!folio) return res.status(404).json({ success: false, error: 'Folio not found' });
  res.json({ success: true, data: folio });
});

// POST add charge
router.post('/folios/:id/charges', authenticate, authorize('admin', 'manager', 'staff'), (req, res) => {
  const folio = folios.find(f => f.id === req.params.id);
  if (!folio) return res.status(404).json({ success: false, error: 'Folio not found' });
  
  const charge = { ...req.body, date: new Date().toISOString() };
  folio.charges.push(charge);
  folio.totalCharges += charge.amount;
  folio.balance = folio.totalCharges - folio.totalPayments;
  
  res.json({ success: true, data: folio });
});

// POST add payment
router.post('/folios/:id/payments', authenticate, authorize('admin', 'manager', 'staff'), (req, res) => {
  const folio = folios.find(f => f.id === req.params.id);
  if (!folio) return res.status(404).json({ success: false, error: 'Folio not found' });
  
  const payment = { ...req.body, date: new Date().toISOString() };
  folio.payments.push(payment);
  folio.totalPayments += payment.amount;
  folio.balance = folio.totalCharges - folio.totalPayments;
  
  if (folio.balance === 0) folio.status = 'settled';
  
  res.json({ success: true, data: folio });
});

export default router;

