const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

// Route files
const authRoutes = require('./routes/auth.routes');
const timesheetRoutes = require('./routes/timesheet.routes');
const beritaAcaraRoutes = require('./routes/beritaAcara.routes');
const monthlyProgressRoutes = require('./routes/monthlyProgress.routes');
const masterRoutes = require('./routes/master.routes');

const app = express();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/timesheet', timesheetRoutes);
app.use('/api/berita-acara', beritaAcaraRoutes);
app.use('/api/monthly-progress', monthlyProgressRoutes);
app.use('/api/master', masterRoutes);

// Welcome route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Timesheet Digital API',
    version: '1.0.0',
    description: 'Sistem Pencatatan Timesheet Digital untuk Monitoring Alat Berat',
    company: 'PT. Dunia Karya Sejati - Sektor Merbau Lirik',
    developer: 'Tegar Prasetya Dwi Wardhana',
    endpoints: {
      auth: '/api/auth',
      timesheet: '/api/timesheet',
      beritaAcara: '/api/berita-acara',
      monthlyProgress: '/api/monthly-progress',
      master: '/api/master'
    }
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

module.exports = app;