const commentModel = require('../models/comment.model');
const userModel = require('../models/user.model');
const foodModel = require('../models/food.model');

async function addComment(req, res) {
    try {
        const { foodId, text } = req.body;
        const userId = req.userId;

        if (!foodId || !text) {
            return res.status(400).json({ message: "Food ID and comment text are required" });
        }

        // Verify food exists
        const food = await foodModel.findByPk(foodId);
        if (!food) {
            return res.status(404).json({ message: "Food item not found" });
        }

        const comment = await commentModel.create({
            text: text,
            userId: userId,
            foodId: foodId
        });

        // Fetch the comment with user details
        const commentWithUser = await commentModel.findByPk(comment.id, {
            include: [{
                model: userModel,
                as: 'user',
                attributes: ['id', 'fullName', 'email']
            }]
        });

        res.status(201).json({
            message: "Comment added successfully",
            comment: commentWithUser
        });
    } catch (error) {
        console.error("Error adding comment:", error);
        res.status(500).json({ message: "Error adding comment" });
    }
}

async function getCommentsByFood(req, res) {
    try {
        const { foodId } = req.params;

        // Verify food exists
        const food = await foodModel.findByPk(foodId);
        if (!food) {
            return res.status(404).json({ message: "Food item not found" });
        }

        const comments = await commentModel.findAll({
            where: { foodId: foodId },
            include: [{
                model: userModel,
                as: 'user',
                attributes: ['id', 'fullName', 'email']
            }],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            message: "Comments retrieved successfully",
            comments: comments
        });
    } catch (error) {
        console.error("Error retrieving comments:", error);
        res.status(500).json({ message: "Error retrieving comments" });
    }
}

async function deleteComment(req, res) {
    try {
        const { commentId } = req.params;
        const userId = req.userId;

        const comment = await commentModel.findByPk(commentId);

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        // Verify the user is the comment owner
        if (comment.userId !== userId) {
            return res.status(403).json({ message: "Unauthorized to delete this comment" });
        }

        await commentModel.destroy({
            where: { id: commentId }
        });

        res.status(200).json({ message: "Comment deleted successfully" });
    } catch (error) {
        console.error("Error deleting comment:", error);
        res.status(500).json({ message: "Error deleting comment" });
    }
}

async function updateComment(req, res) {
    try {
        const { commentId } = req.params;
        const { text } = req.body;
        const userId = req.userId;

        if (!text) {
            return res.status(400).json({ message: "Comment text is required" });
        }

        const comment = await commentModel.findByPk(commentId);

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        // Verify the user is the comment owner
        if (comment.userId !== userId) {
            return res.status(403).json({ message: "Unauthorized to update this comment" });
        }

        await comment.update({ text: text });

        const updatedComment = await commentModel.findByPk(commentId, {
            include: [{
                model: userModel,
                as: 'user',
                attributes: ['id', 'fullName', 'email']
            }]
        });

        res.status(200).json({
            message: "Comment updated successfully",
            comment: updatedComment
        });
    } catch (error) {
        console.error("Error updating comment:", error);
        res.status(500).json({ message: "Error updating comment" });
    }
}

module.exports = {
    addComment,
    getCommentsByFood,
    deleteComment,
    updateComment
};
