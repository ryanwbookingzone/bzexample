import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Mock data
let reservations = [
  {
    id: '1',
    confirmationNumber: 'CONF-2025-001',
    guestName: 'John Smith',
    email: 'john@email.com',
    phone: '555-0101',
    checkIn: '2025-11-20',
    checkOut: '2025-11-23',
    roomType: 'Deluxe King',
    roomNumber: '301',
    guests: 2,
    rate: 250.00,
    status: 'confirmed',
    source: 'Direct',
    specialRequests: 'Late checkout if possible',
    createdAt: '2025-11-10T10:00:00Z'
  },
  {
    id: '2',
    confirmationNumber: 'CONF-2025-002',
    guestName: 'Sarah Johnson',
    email: 'sarah@email.com',
    phone: '555-0102',
    checkIn: '2025-11-18',
    checkOut: '2025-11-21',
    roomType: 'Suite',
    roomNumber: '401',
    guests: 3,
    rate: 350.00,
    status: 'checked-in',
    source: 'Booking.com',
    createdAt: '2025-11-05T14:30:00Z'
  }
];

/**
 * @route   GET /api/v1/reservations
 * @desc    Get all reservations
 * @access  Private
 */
router.get('/', authenticate, (req, res) => {
  try {
    const { status, checkIn, checkOut, guestName } = req.query;
    
    let filteredReservations = [...reservations];

    // Filter by status
    if (status) {
      filteredReservations = filteredReservations.filter(r => r.status === status);
    }

    // Filter by check-in date
    if (checkIn) {
      filteredReservations = filteredReservations.filter(r => r.checkIn >= checkIn);
    }

    // Filter by check-out date
    if (checkOut) {
      filteredReservations = filteredReservations.filter(r => r.checkOut <= checkOut);
    }

    // Filter by guest name
    if (guestName) {
      filteredReservations = filteredReservations.filter(r => 
        r.guestName.toLowerCase().includes(guestName.toLowerCase())
      );
    }

    res.json({
      success: true,
      count: filteredReservations.length,
      data: filteredReservations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * @route   GET /api/v1/reservations/:id
 * @desc    Get single reservation
 * @access  Private
 */
router.get('/:id', authenticate, (req, res) => {
  try {
    const reservation = reservations.find(r => r.id === req.params.id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        error: 'Reservation not found'
      });
    }

    res.json({
      success: true,
      data: reservation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * @route   POST /api/v1/reservations
 * @desc    Create new reservation
 * @access  Private
 */
router.post('/', authenticate, authorize('admin', 'manager', 'staff'), (req, res) => {
  try {
    const newReservation = {
      id: String(reservations.length + 1),
      confirmationNumber: `CONF-${new Date().getFullYear()}-${String(reservations.length + 1).padStart(3, '0')}`,
      ...req.body,
      status: req.body.status || 'pending',
      createdAt: new Date().toISOString()
    };

    reservations.push(newReservation);

    res.status(201).json({
      success: true,
      data: newReservation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * @route   PUT /api/v1/reservations/:id
 * @desc    Update reservation
 * @access  Private
 */
router.put('/:id', authenticate, authorize('admin', 'manager', 'staff'), (req, res) => {
  try {
    const index = reservations.findIndex(r => r.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        error: 'Reservation not found'
      });
    }

    reservations[index] = {
      ...reservations[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      data: reservations[index]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * @route   DELETE /api/v1/reservations/:id
 * @desc    Delete reservation
 * @access  Private (Admin only)
 */
router.delete('/:id', authenticate, authorize('admin'), (req, res) => {
  try {
    const index = reservations.findIndex(r => r.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        error: 'Reservation not found'
      });
    }

    reservations.splice(index, 1);

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * @route   GET /api/v1/reservations/stats/summary
 * @desc    Get reservation statistics
 * @access  Private
 */
router.get('/stats/summary', authenticate, (req, res) => {
  try {
    const stats = {
      total: reservations.length,
      confirmed: reservations.filter(r => r.status === 'confirmed').length,
      checkedIn: reservations.filter(r => r.status === 'checked-in').length,
      checkedOut: reservations.filter(r => r.status === 'checked-out').length,
      cancelled: reservations.filter(r => r.status === 'cancelled').length,
      totalRevenue: reservations.reduce((sum, r) => {
        if (r.status !== 'cancelled') {
          const nights = Math.ceil((new Date(r.checkOut) - new Date(r.checkIn)) / (1000 * 60 * 60 * 24));
          return sum + (r.rate * nights);
        }
        return sum;
      }, 0)
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;

