const express = require('express');
const router = express.Router();
const foodPartnerController = require('../controllers/food-partner.controller');
const { authUserMiddleware } = require('../middlewares/auth.middleware');

/* api/food-partner/:id */
router.get('/:id', authUserMiddleware, foodPartnerController.getFoodPartnerById);

module.exports = router;
