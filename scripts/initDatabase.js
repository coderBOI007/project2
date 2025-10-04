require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/database');

// Import models
const User = require('../models/User');
const Category = require('../models/Category');
const Item = require('../models/Item');
const Order = require('../models/Order');

async function initializeDatabase() {
  try {
    await connectDB();
    
    console.log('Database initialized successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1);
  }
}

initializeDatabase();