/**
 * 404 Not Found middleware
 */
export const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`,
    availableRoutes: [
      'GET /health',
      'POST /api/v1/auth/login',
      'POST /api/v1/auth/register',
      'GET /api/v1/reservations',
      'GET /api/v1/frontdesk/folios',
      'GET /api/v1/housekeeping/tasks',
      'GET /api/v1/pos/orders',
      'GET /api/v1/inventory/items',
      'GET /api/v1/crm/guests',
      'GET /api/v1/finance/transactions',
      'GET /api/v1/reports/occupancy',
      'GET /api/v1/events/bookings',
      'GET /api/v1/maintenance/workorders',
      'GET /api/v1/purchasing/pos',
      'GET /api/v1/hr/employees',
      'GET /api/v1/settings/property'
    ]
  });
};

