require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 5000;

// Connect to database
connectDB();

// Start server
const server = app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║         TIMESHEET DIGITAL SYSTEM - BACKEND API               ║
║                                                              ║
║  Company: PT. Dunia Karya Sejati - Sektor Merbau Lirik      ║
║  Developer: Tegar Prasetya Dwi Wardhana                      ║
║  University: Universitas Islam Riau                          ║
║                                                              ║
║  Server running on port: ${PORT}                              ║
║  Environment: ${process.env.NODE_ENV || 'development'}       ║
║  API Base URL: http://localhost:${PORT}                      ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});

// Handle SIGTERM
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
  });
});