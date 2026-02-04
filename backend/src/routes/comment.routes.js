const express = require('express');
const router = express.Router();
const commentController = require('../controllers/comment.controller');
const { authUserMiddleware } = require('../middlewares/auth.middleware');

/* POST /api/comments - Add a new comment [protected] */
router.post('/', authUserMiddleware, commentController.addComment);

/* GET /api/comments/:foodId - Get all comments for a food item */
router.get('/:foodId', commentController.getCommentsByFood);

/* DELETE /api/comments/:commentId - Delete a comment [protected] */
router.delete('/:commentId', authUserMiddleware, commentController.deleteComment);

/* PUT /api/comments/:commentId - Update a comment [protected] */
router.put('/:commentId', authUserMiddleware, commentController.updateComment);

module.exports = router;
