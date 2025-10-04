const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  item_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Item',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  unit_price: {
    type: Number,
    required: true,
    min: 0
  }
});

const approvalSchema = new mongoose.Schema({
  admin_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['approved', 'rejected']
  },
  comments: String,
  approved_at: {
    type: Date,
    default: Date.now
  }
});

const orderSchema = new mongoose.Schema({
  order_number: {
    type: String,
    required: true,
    unique: true
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [orderItemSchema],
  total_amount: {
    type: Number,
    default: 0,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'completed'],
    default: 'pending'
  },
  order_date: {
    type: Date,
    default: Date.now
  },
  approval: approvalSchema,
  updated_at: {
    type: Date,
    default: Date.now
  }
});

orderSchema.pre('save', function(next) {
  this.updated_at = Date.now();
  
  // Calculate total amount
  if (this.items && this.items.length > 0) {
    this.total_amount = this.items.reduce((total, item) => {
      return total + (item.quantity * item.unit_price);
    }, 0);
  }
  
  next();
});

module.exports = mongoose.model('Order', orderSchema);