const express = require('express');
const route = express.Router();
const productController = require('../controller/productController');

route.post('/products',productController.addProduct);
route.get('/products',productController.getProducts);
route.get('/products/:id',productController.getProductById);
route.put('/products/:id',productController.updateProduct);
route.delete('/products/:id',productController.deleteProduct);

module.exports = route

