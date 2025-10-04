const Category = require('../models/Category');

const categoryController = {
  async getAllCategories(req, res, next) {
    try {
      const categories = await Category.find();
      
      res.json({ 
        success: true, 
        message: 'Categories retrieved successfully',
        count: categories.length,
        data: categories 
      });
    } catch (error) {
      next(error);
    }
  },

  async getCategoryById(req, res, next) {
    try {
      const category = await Category.findById(req.params.id);
      
      if (!category) {
        return res.status(404).json({ 
          success: false, 
          error: 'Category not found' 
        });
      }
      
      res.json({ 
        success: true, 
        message: 'Category retrieved successfully',
        data: category 
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = categoryController;