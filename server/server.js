// server/server.js
const express = require('express');
const morgan = require('morgan');
const path = require('path');
const connectDB = require('./config/db');
const securityMiddleware = require('./middleware/security');
const errorController = require('./middleware/errorController');
const cors = require('./middleware/cors');

// Load environment variables
require('dotenv').config({ path: './config/config.env' });

// Connect to database
connectDB();

// Initialize express app
const app = express();

// Apply CORS middleware first
app.use(cors);

// Security middleware
securityMiddleware(app);

// Body parser - must be before routes
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/courses', require('./routes/courseRoutes'));
app.use('/api/v1/innovation', require('./routes/innovationRoutes'));
app.use('/api/v1/credits', require('./routes/creditsRoutes'));
app.use('/api/v1/trial-log', require('./routes/trialLogRoutes'));
app.use('/api/v1/analytics', require('./routes/analyticsRoutes'));
app.use('/api/v1/resources', require('./routes/resourceRoutes'));
app.use('/api/v1/reports', require('./routes/reportRoutes'));
app.use('/api/v1/students', require('./routes/studentRoutes'));
app.use('/api/v1/users', require('./routes/userRoutes'));

// Error handling middleware (should be after all other middleware and routes)
app.use(errorController);

// Start server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

module.exports = app;