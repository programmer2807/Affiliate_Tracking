const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

// Import routes
const affiliateRoutes = require('./routes/affiliateRoutes');
const trackingRoutes = require('./routes/trackingRoutes');

// Import middleware
const errorHandler = require('./middleware/errorHandler');

// Import database configuration
const { initDb } = require('./config/db');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3001',
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

// Initialize database
initDb().catch(console.error);

// Routes
app.use('/api/affiliate', affiliateRoutes);
app.use('/api', trackingRoutes);

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});