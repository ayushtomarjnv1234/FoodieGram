const foodPartnerModel = require('../models/foodpartner.model');
const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');


async function authFoodPartnerMiddleware(req,res,next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Unauthorized Access" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const foodPartner = await foodPartnerModel.findByPk(decoded.id);
        
        if (!foodPartner) {
            return res.status(401).json({ message: "Unauthorized Access" });
        }
        
        req.foodPartner = foodPartner;
        next();

    } catch (err) {
        return res.status(401).json({ message: "Unauthorized Access" });
    }
}

async function authUserMiddleware(req,res,next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized Access" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        
        const user = await userModel.findByPk(decoded.id);
        
        req.userId = decoded.id;
        
        next();
        
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized Access" });
    }
}

module.exports = { authFoodPartnerMiddleware, authUserMiddleware };