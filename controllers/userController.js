const User = require('../models/User');

const userController = {
  async getAllUsers(req, res, next) {
    try {
      const users = await User.find().select('-password_hash');
      res.json({ success: true, data: users });
    } catch (error) {
      next(error);
    }
  },

  async getUserById(req, res, next) {
    try {
      const user = await User.findById(req.params.id).select('-password_hash');
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  },

  async updateUser(req, res, next) {
    try {
      // Users can only update their own profile unless they're admin
      if (req.user.role !== 'admin' && req.user.id !== req.params.id) {
        return res.status(403).json({ 
          success: false, 
          error: 'Not authorized to update this user' 
        });
      }

      const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      ).select('-password_hash');

      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }

      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  },

  async deleteUser(req, res, next) {
    try {
      const user = await User.findByIdAndUpdate(
        req.params.id,
        { is_active: false, updated_at: Date.now() },
        { new: true }
      );

      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }

      res.json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = userController;