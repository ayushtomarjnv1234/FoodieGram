const express = require('express');
const router = express.Router();
const foodController = require('../controllers/food.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const multer = require('multer');

const upload = multer({ storage: multer.memoryStorage() });

/* POST /api/food/[protected] - Create a new food item */
router.post('/', authMiddleware.authFoodPartnerMiddleware, upload.single('video'), foodController.createFoodItem);

/* GET /api/food - Get all food items */
router.get('/', foodController.getFoodItems);

/* GET /api/food/saved - Get user's saved items */
router.get('/saved', authMiddleware.authUserMiddleware, foodController.getSavedItems);

/* DELETE /api/food/:foodId - Delete a food item [protected] */
router.delete('/:foodId', authMiddleware.authFoodPartnerMiddleware, foodController.deleteFoodItem);

router.post('/like', authMiddleware.authUserMiddleware, foodController.likeFoodItem);

router.post('/save', authMiddleware.authUserMiddleware, foodController.saveFoodItem);

module.exports = router;