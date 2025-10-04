const generateOrderNumber = async (Order) => {
  const count = await Order.countDocuments();
  return `ORD-${String(count + 1).padStart(3, '0')}`;
};

const calculateOrderTotal = (items) => {
  return items.reduce((total, item) => {
    return total + (item.quantity * item.unit_price);
  }, 0);
};

const formatResponse = (success, data, message = '') => {
  return {
    success,
    data,
    message
  };
};

module.exports = {
  generateOrderNumber,
  calculateOrderTotal,
  formatResponse
};