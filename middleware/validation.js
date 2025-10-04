const validateItem = (req, res, next) => {
  const { name, price, size, category_id } = req.body;

  if (!name || !price || !size || !category_id) {
    return res.status(400).json({
      success: false,
      error: 'Name, price, size, and category are required'
    });
  }

  if (!['small', 'medium', 'large'].includes(size)) {
    return res.status(400).json({
      success: false,
      error: 'Size must be small, medium, or large'
    });
  }

  if (price < 0) {
    return res.status(400).json({
      success: false,
      error: 'Price must be a positive number'
    });
  }

  next();
};

const validateOrder = (req, res, next) => {
  const { items } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Order must contain at least one item'
    });
  }

  for (let item of items) {
    if (!item.item_id || !item.quantity) {
      return res.status(400).json({
        success: false,
        error: 'Each item must have item_id and quantity'
      });
    }

    if (item.quantity < 1) {
      return res.status(400).json({
        success: false,
        error: 'Quantity must be at least 1'
      });
    }
  }

  next();
};

module.exports = { validateItem, validateOrder };