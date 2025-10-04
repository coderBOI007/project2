const Order = require('../models/Order');
const Item = require('../models/Item');

const orderController = {
  async getAllOrders(req, res, next) {
    try {
      let query = {};
      
      // Regular users can only see their own orders
      if (req.user.role === 'user') {
        query.user_id = req.user.id;
      }

      const orders = await Order.find(query)
        .populate('user_id', 'username email')
        .populate('items.item_id', 'name price sku')
        .populate('approval.admin_id', 'username');

      res.json({ success: true, data: orders });
    } catch (error) {
      next(error);
    }
  },

  async getOrderById(req, res, next) {
    try {
      const order = await Order.findById(req.params.id)
        .populate('user_id', 'username email')
        .populate('items.item_id', 'name price sku size')
        .populate('approval.admin_id', 'username');

      if (!order) {
        return res.status(404).json({ success: false, error: 'Order not found' });
      }

      // Check if user is authorized to view this order
      if (req.user.role === 'user' && order.user_id._id.toString() !== req.user.id) {
        return res.status(403).json({ 
          success: false, 
          error: 'Not authorized to view this order' 
        });
      }

      res.json({ success: true, data: order });
    } catch (error) {
      next(error);
    }
  },

  async createOrder(req, res, next) {
    try {
      const { items } = req.body;

      // Validate items and get current prices
      const orderItems = [];
      for (let item of items) {
        const product = await Item.findById(item.item_id);
        if (!product) {
          return res.status(400).json({ 
            success: false, 
            error: `Item with ID ${item.item_id} not found` 
          });
        }

        if (product.stock_quantity < item.quantity) {
          return res.status(400).json({ 
            success: false, 
            error: `Insufficient stock for ${product.name}` 
          });
        }

        orderItems.push({
          item_id: item.item_id,
          quantity: item.quantity,
          unit_price: product.price
        });

        // Update stock quantity
        product.stock_quantity -= item.quantity;
        await product.save();
      }

      // Generate order number
      const orderCount = await Order.countDocuments();
      const orderNumber = `ORD-${String(orderCount + 1).padStart(3, '0')}`;

      const order = new Order({
        order_number: orderNumber,
        user_id: req.user.id,
        items: orderItems,
        status: 'pending'
      });

      await order.save();
      await order.populate('items.item_id', 'name price sku');

      res.status(201).json({ success: true, data: order });
    } catch (error) {
      next(error);
    }
  },

  async approveOrder(req, res, next) {
    try {
      const { status, comments } = req.body;

      const order = await Order.findById(req.params.id);
      if (!order) {
        return res.status(404).json({ success: false, error: 'Order not found' });
      }

      order.status = status;
      order.approval = {
        admin_id: req.user.id,
        status,
        comments,
        approved_at: new Date()
      };

      await order.save();
      await order.populate('approval.admin_id', 'username');

      res.json({ success: true, data: order });
    } catch (error) {
      next(error);
    }
  },

  async updateOrder(req, res, next) {
    try {
      const order = await Order.findById(req.params.id);
      
      if (!order) {
        return res.status(404).json({ success: false, error: 'Order not found' });
      }

      // Users can only update their own pending orders
      if (req.user.role === 'user' && 
          (order.user_id.toString() !== req.user.id || order.status !== 'pending')) {
        return res.status(403).json({ 
          success: false, 
          error: 'Not authorized to update this order' 
        });
      }

      const updatedOrder = await Order.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      ).populate('items.item_id', 'name price sku');

      res.json({ success: true, data: updatedOrder });
    } catch (error) {
      next(error);
    }
  },

  async deleteOrder(req, res, next) {
    try {
      const order = await Order.findById(req.params.id);
      
      if (!order) {
        return res.status(404).json({ success: false, error: 'Order not found' });
      }

      // Users can only delete their own pending orders
      if (req.user.role === 'user' && 
          (order.user_id.toString() !== req.user.id || order.status !== 'pending')) {
        return res.status(403).json({ 
          success: false, 
          error: 'Not authorized to delete this order' 
        });
      }

      // Restore stock if order is deleted
      if (order.status === 'pending') {
        for (let item of order.items) {
          const product = await Item.findById(item.item_id);
          if (product) {
            product.stock_quantity += item.quantity;
            await product.save();
          }
        }
      }

      await Order.findByIdAndDelete(req.params.id);

      res.json({ success: true, message: 'Order deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = orderController;