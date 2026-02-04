const foodModel = require('../models/food.model');
const foodPartnerModel = require('../models/foodpartner.model');
const storageService = require('../services/storage.service');
const { v4: uuidv4 } = require('uuid');
const likeModel = require('../models/like.model');
const saveModel = require('../models/save.model');
const commentModel = require('../models/comment.model');

async function createFoodItem(req, res) {
    
    console.log(req.foodPartner); 
    const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuidv4());

    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartnerId: req.foodPartner.id
    });
    res.status(201).json({
        message: "Food item created successfully",
        foodItem: foodItem
    });
}

async function getFoodItems(req, res) {
    const foodItems = await foodModel.findAll({
        include: [{
            model: foodPartnerModel,
            attributes: ['id', 'businessname', 'ownername', 'phonenumber']
        }]
    });
    res.status(200).json({
        message: "Food items retrieved successfully",
        foodItems: foodItems
    });
}

async function likeFoodItem(req, res) {
    const { foodItemId } = req.body;
    const userId = req.userId;

    const isAlreadyLiked = await likeModel.findOne({
        where: {
            userId: userId,
            foodId: foodItemId
        }
    });

    if (isAlreadyLiked) {
        await likeModel.destroy({
            where: {
                userId: userId,
                foodId: foodItemId
            }
        });

        await foodModel.increment(
            { likeCount: -1 },
            { where: { id: foodItemId } }
        );

        return res.status(200).json({
            message: "Food item unliked successfully"
        });
    }

    const like = await likeModel.create({
        userId: userId,
        foodId: foodItemId
    });

    await foodModel.increment(
        { likeCount: 1 },
        { where: { id: foodItemId } }
    );

    res.status(201).json({
        message: "Food item liked successfully",
        like: like
    });

}

async function saveFoodItem(req, res) {
    const userId = req.userId;
    const { foodItemId } = req.body;

    const isAlreadySaved = await saveModel.findOne({
        where: {
            userId: userId,
            foodId: foodItemId
        }
    });

    if (isAlreadySaved) {
        await saveModel.destroy({
            where: {
                userId: userId,
                foodId: foodItemId
            }
        });
        return res.status(200).json({
            message: "Food item unsaved successfully"
        });
    }

    const save = await saveModel.create({
        userId: userId,
        foodId: foodItemId
    });
    
    res.status(201).json({
        message: "Food item saved successfully",
        save: save
    });
}

async function getSavedItems(req, res) {
    const userId = req.userId;

    try {
        const savedItems = await saveModel.findAll({
            where: { userId },
            include: [{
                model: foodModel,
                attributes: ['id', 'name', 'description', 'video', 'foodPartnerId', 'likeCount']
            }]
        });

        const foodItems = savedItems.map(item => item.Food);

        res.status(200).json({
            message: "Saved items retrieved successfully",
            savedItems: foodItems
        });
    } catch (error) {
        console.error('Error fetching saved items:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

async function deleteFoodItem(req, res) {
    try {
        const { foodId } = req.params;
        const foodPartnerId = req.foodPartner.id;

        // Find the food item
        const food = await foodModel.findByPk(foodId);

        if (!food) {
            return res.status(404).json({ message: "Food item not found" });
        }

        // Verify the food item belongs to the logged-in food partner
        if (food.foodPartnerId !== foodPartnerId) {
            return res.status(403).json({ message: "Unauthorized to delete this food item" });
        }

        // Delete related comments, likes and saves
        await commentModel.destroy({
            where: { foodId: foodId }
        });

        await likeModel.destroy({
            where: { foodId: foodId }
        });

        await saveModel.destroy({
            where: { foodId: foodId }
        });

        // Delete the food item
        await foodModel.destroy({
            where: { id: foodId }
        });

        res.status(200).json({
            message: "Food item deleted successfully"
        });
    } catch (error) {
        console.error('Error deleting food item:', error);
        res.status(500).json({ message: 'Error deleting food item' });
    }
}

module.exports = { createFoodItem, getFoodItems, likeFoodItem, saveFoodItem, getSavedItems, deleteFoodItem };