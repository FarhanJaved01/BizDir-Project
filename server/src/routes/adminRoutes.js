const express = require('express');
const router = express.Router();
const businessController = require('../controllers/businessController');
const userController = require('../controllers/userController');

// Business Management
router.put('/businesses/:id', businessController.updateBusiness);
router.delete('/businesses/:id', businessController.deleteBusiness);

// User Management
router.get('/users', userController.getAllUsers);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

module.exports = router;
