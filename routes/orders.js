const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ 
    success: true,
    message: 'Orders endpoint - ready for implementation',
    data: []
  });
});

module.exports = router;