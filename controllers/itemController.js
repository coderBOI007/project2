const Item = require('../models/Item');

const itemController = {
  async getAllItems(req, res, next) {
    try {
      // Remove populate temporarily to fix the error
      const items = await Item.find({ is_active: true })
        .populate('category_id', 'name description');
        // .populate('created_by', 'username email'); // Comment this out for now
      
      res.json({ 
        success: true, 
        message: 'Items retrieved successfully',
        count: items.length,
        data: items 
      });
    } catch (error) {
      console.error('Error fetching items:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to fetch items' 
      });
    }
  },

  async getItemById(req, res, next) {
    try {
      const item = await Item.findById(req.params.id)
        .populate('category_id', 'name description');
        // .populate('created_by', 'username email'); // Comment this out for now
      
      if (!item) {
        return res.status(404).json({ 
          success: false, 
          error: 'Item not found' 
        });
      }
      
      res.json({ 
        success: true, 
        message: 'Item retrieved successfully',
        data: item 
      });
    } catch (error) {
      console.error('Error fetching item:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to fetch item' 
      });
    }
  }
};

module.exports = itemController;