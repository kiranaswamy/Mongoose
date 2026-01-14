const express = require('express');
const router = express.Router();
const cartController = require('../controller/cartController');

router.post('/cart', cartController.addtoCart);
router.get('/cart/:userId', cartController.getCart);
router.put('/cart', cartController.updateCartItem);
router.delete('/cart', cartController.removeFromCart);

module.exports = router;
