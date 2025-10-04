require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/database');

// Import models
const User = require('../models/User');
const Category = require('../models/Category');
const Item = require('../models/Item');
const Order = require('../models/Order');

async function seedDatabase() {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Item.deleteMany({});
    await Order.deleteMany({});

    console.log('Cleared existing data...');

    // Create users
    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('user123', 10);

    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@companyx.com',
      password_hash: adminPassword,
      role: 'admin'
    });

    const regularUser = await User.create({
      username: 'john_doe',
      email: 'john@companyx.com',
      password_hash: userPassword,
      role: 'user'
    });

    console.log('Created users...');

    // Create categories
    const categories = await Category.insertMany([
      { name: 'Electronics', description: 'Electronic devices and accessories' },
      { name: 'Office Supplies', description: 'Office stationery and supplies' },
      { name: 'Furniture', description: 'Office furniture and equipment' },
      { name: 'Software', description: 'Software licenses and applications' }
    ]);

    console.log('Created categories...');

    // Create items
    const items = await Item.insertMany([
      {
        name: 'Laptop Dell XPS 13',
        description: '13-inch business laptop',
        price: 1299.99,
        size: 'medium',
        category_id: categories[0]._id,
        stock_quantity: 15,
        sku: 'ELEC-LAP-DXPS-001',
        created_by: adminUser._id
      },
      {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse',
        price: 29.99,
        size: 'small',
        category_id: categories[0]._id,
        stock_quantity: 50,
        sku: 'ELEC-MOU-WRL-002',
        created_by: adminUser._id
      },
      {
        name: 'Office Chair',
        description: 'Executive office chair',
        price: 299.99,
        size: 'large',
        category_id: categories[2]._id,
        stock_quantity: 8,
        sku: 'FURN-CHA-EXC-003',
        created_by: adminUser._id
      },
      {
        name: 'Notebook Pack',
        description: 'Set of 5 premium notebooks',
        price: 12.50,
        size: 'small',
        category_id: categories[1]._id,
        stock_quantity: 100,
        sku: 'OFF-NOT-PRM-004',
        created_by: adminUser._id
      }
    ]);

    console.log('Created items...');

    // Create orders
    const orders = await Order.insertMany([
      {
        order_number: 'ORD-001',
        user_id: regularUser._id,
        items: [
          {
            item_id: items[1]._id,
            quantity: 2,
            unit_price: 29.99
          },
          {
            item_id: items[3]._id,
            quantity: 3,
            unit_price: 12.50
          }
        ],
        status: 'approved',
        approval: {
          admin_id: adminUser._id,
          status: 'approved',
          comments: 'Standard office supplies approved',
          approved_at: new Date()
        }
      },
      {
        order_number: 'ORD-002',
        user_id: regularUser._id,
        items: [
          {
            item_id: items[0]._id,
            quantity: 1,
            unit_price: 1299.99
          }
        ],
        status: 'pending'
      }
    ]);

    console.log('Created orders...');
    console.log('Database seeded successfully!');

    // Display created data
    console.log('\n=== SEEDED DATA SUMMARY ===');
    console.log(`Users: ${await User.countDocuments()}`);
    console.log(`Categories: ${await Category.countDocuments()}`);
    console.log(`Items: ${await Item.countDocuments()}`);
    console.log(`Orders: ${await Order.countDocuments()}`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();