const express = require('express');
const router = express.Router();
const orderController = require('../controller/orderController');

router.post('/order',orderController.placeOrder);
router.get('/order/:userId', orderController.getOrders);

module.exports = router;
