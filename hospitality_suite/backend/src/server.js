import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

// Import routes
import reservationRoutes from './routes/reservations.js';
import frontdeskRoutes from './routes/frontdesk.js';
import housekeepingRoutes from './routes/housekeeping.js';
import posRoutes from './routes/pos.js';
import inventoryRoutes from './routes/inventory.js';
import crmRoutes from './routes/crm.js';
import financeRoutes from './routes/finance.js';
import reportsRoutes from './routes/reports.js';
import eventsRoutes from './routes/events.js';
import maintenanceRoutes from './routes/maintenance.js';
import purchasingRoutes from './routes/purchasing.js';
import hrRoutes from './routes/hr.js';
import settingsRoutes from './routes/settings.js';
import authRoutes from './routes/auth.js';
import aiAssistantRoutes from './routes/ai-assistant.js';

// Import middleware
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());

// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression middleware
app.use(compression());

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV
  });
});

// API routes
const API_VERSION = process.env.API_VERSION || 'v1';

app.use(`/api/${API_VERSION}/auth`, authRoutes);
app.use(`/api/${API_VERSION}/ai`, aiAssistantRoutes);
app.use(`/api/${API_VERSION}/reservations`, reservationRoutes);
app.use(`/api/${API_VERSION}/frontdesk`, frontdeskRoutes);
app.use(`/api/${API_VERSION}/housekeeping`, housekeepingRoutes);
app.use(`/api/${API_VERSION}/pos`, posRoutes);
app.use(`/api/${API_VERSION}/inventory`, inventoryRoutes);
app.use(`/api/${API_VERSION}/crm`, crmRoutes);
app.use(`/api/${API_VERSION}/finance`, financeRoutes);
app.use(`/api/${API_VERSION}/reports`, reportsRoutes);
app.use(`/api/${API_VERSION}/events`, eventsRoutes);
app.use(`/api/${API_VERSION}/maintenance`, maintenanceRoutes);
app.use(`/api/${API_VERSION}/purchasing`, purchasingRoutes);
app.use(`/api/${API_VERSION}/hr`, hrRoutes);
app.use(`/api/${API_VERSION}/settings`, settingsRoutes);

// Error handling middleware (must be last)
app.use(notFound);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log('\n🚀 Hospitality ERP Backend Server Starting...\n');
  console.log('='.repeat(60));
  console.log(`📍 Server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📡 API Version: ${API_VERSION}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}/api/${API_VERSION}`);
  console.log(`💚 Health Check: http://localhost:${PORT}/health`);
  console.log('='.repeat(60));
  console.log('\n✨ Available Endpoints:');
  console.log(`   POST   /api/${API_VERSION}/auth/login`);
  console.log(`   POST   /api/${API_VERSION}/auth/register`);
  console.log(`   GET    /api/${API_VERSION}/reservations`);
  console.log(`   GET    /api/${API_VERSION}/frontdesk/folios`);
  console.log(`   GET    /api/${API_VERSION}/housekeeping/tasks`);
  console.log(`   GET    /api/${API_VERSION}/pos/orders`);
  console.log(`   GET    /api/${API_VERSION}/inventory/items`);
  console.log(`   GET    /api/${API_VERSION}/crm/guests`);
  console.log(`   GET    /api/${API_VERSION}/finance/transactions`);
  console.log(`   GET    /api/${API_VERSION}/reports/occupancy`);
  console.log(`   GET    /api/${API_VERSION}/events/bookings`);
  console.log(`   GET    /api/${API_VERSION}/maintenance/workorders`);
  console.log(`   GET    /api/${API_VERSION}/purchasing/pos`);
  console.log(`   GET    /api/${API_VERSION}/hr/employees`);
  console.log(`   GET    /api/${API_VERSION}/settings/property`);
  console.log('\n🎉 Server ready to accept requests!\n');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

export default app;

