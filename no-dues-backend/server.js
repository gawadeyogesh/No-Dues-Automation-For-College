// server.js
const express  = require('express');
const cors     = require('cors');
const morgan   = require('morgan');
require('dotenv').config();

const connectDB     = require('./config/db');
const authRoutes    = require('./routes/auth');
const adminRoutes   = require('./routes/admin');
const studentRoutes = require('./routes/student');

const app = express();

// 1) Connect to MongoDB
connectDB();

// 2) Middleware
app.use(cors({ origin: 'http://localhost:3000' }));  // React dev URL
app.use(express.json());
app.use(morgan('dev'));

// 3) Mount routes
app.use('/api/auth',    authRoutes);
app.use('/api/admin',   adminRoutes);
app.use('/api/student', studentRoutes);

// 4) Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

// 5) Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server listening on port ${PORT}`));
