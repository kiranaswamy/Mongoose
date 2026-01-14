const express = require('express');
const route = express.Router();

const userController = require('../controller/userController');

route.post('/user',userController.addUser);
route.get('/user',userController.getUser);
route.get('/user/:id',userController.getUserById);
route.put('/user/:id',userController.updateUser);
route.delete('/user/:id',userController.deleteUser);

module.exports = route