const foodPartnerModel = require('../models/foodpartner.model');
const foodModel = require('../models/food.model');

async function getFoodPartnerById(req, res) {
    const foodPartnerId = req.params.id;

    try {
        const foodPartner = await foodPartnerModel.findByPk(foodPartnerId);

        if (!foodPartner) {
            return res.status(404).json({ message: 'Food Partner not found' });
        }

        const foodItemsByFoodPartner = await foodModel.findAll({
            where: { foodPartnerId }
        });

        return res.status(200).json({
            message: 'Food Partner fetched successfully',
            id: foodPartner.id,
            businessname: foodPartner.businessname,
            ownername: foodPartner.ownername,
            phonenumber: foodPartner.phonenumber,
            email: foodPartner.email,
            foodItems: foodItemsByFoodPartner
        });
    } catch (error) {
        console.error('Error fetching food partner:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = {
    getFoodPartnerById
};
