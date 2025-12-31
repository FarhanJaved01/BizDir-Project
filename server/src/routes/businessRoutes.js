const express = require('express');
const router = express.Router();
const businessController = require('../controllers/businessController');

router.post('/', businessController.createBusiness);
router.get('/', businessController.getAllBusinesses);
router.get('/:id', businessController.getBusinessById);

module.exports = router;
