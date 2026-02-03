const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const FoodPartner = require('../models/foodpartner.model');

async function registerUser(req,res){
    const { fullName, phone } = req.body;
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password?.trim();

    const isUserAlreadyexist= await userModel.findOne({
        where: { email: email }
    });

    if(isUserAlreadyexist){
        return res.status(400).json({
            message:"User already exist"
        });
    }
    
    const hashedPassword= await bcrypt.hash(password,10);

    const user = await userModel.create({
        fullName:fullName,
        phone:phone,
        email:email,
        password:hashedPassword
    })

    const token= jwt.sign({
        id:user.id,
        },process.env.JWT_SECRET)
        
    res.cookie("token", token, { 
        httpOnly: false,
        secure: false,
        sameSite: 'Lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
    })
        
        res.status(201).json({
            message:"User registered successfully",
            user:{
                id:user.id,
                fullName:user.fullName,
                email:user.email
            }
        });
}

async function loginUser(req, res) {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password?.trim();

    const user = await userModel.findOne({ where: { email } });

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }

    const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET
    );

    res.cookie("token", token, { 
        httpOnly: false,
        secure: false,
        sameSite: 'Lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
        message: "Login successful",
        user: {
            id: user.id,
            fullName: user.fullName,
            email: user.email
        }
    });
}

function logoutUser(req, res) {
    res.clearCookie("token");

    res.status(200).json({
        message: "Logout successful"
    });
}

async function registerFoodPartner(req,res) {
    try {
        const { Business_name, owner_name, phone_number , email, password } = req.body;

        const isAccountAreadyexist= await FoodPartner.findOne({
            where: { email: email }
        });

        if(isAccountAreadyexist){
            return res.status(400).json({
                message:"Account already exist"
            });
        }
        const hashedPassword= await bcrypt.hash(password,10);
        const foodpartner = await FoodPartner.create({
            businessname: Business_name,
            ownername: owner_name,
            phonenumber: phone_number,
            email: email,
            password: hashedPassword
        })
        const token= jwt.sign({
            id:foodpartner.id,
            },process.env.JWT_SECRET)
            
        res.cookie("token", token, { 
            httpOnly: false,
            secure: false,
            sameSite: 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
            
            res.status(201).json({
                message:"Food partner registered successfully",
                foodpartner:{
                    id:foodpartner.id,
                    businessname:foodpartner.businessname,
                    ownername:foodpartner.ownername,
                    phonenumber:foodpartner.phonenumber,
                    email:foodpartner.email
                }
            });
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({
            message: "Error registering food partner",
            error: error.message
        });
    }
}

async function loginFoodPartner(req, res) {
    const { email, password } = req.body;

    const foodpartner = await FoodPartner.findOne({ where: { email } }); 
    if (!foodpartner) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }
    const isPasswordValid = await bcrypt.compare(password, foodpartner.password);

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }
    const token = jwt.sign(
        { id: foodpartner.id },
        process.env.JWT_SECRET
    );  
    res.cookie("token", token, { 
        httpOnly: false,
        secure: false,
        sameSite: 'Lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
        message: "Login successful",
        foodpartner: {
            id: foodpartner.id,
            name: foodpartner.name,
            email: foodpartner.email
        }
    });
}         

async function logoutFoodPartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Food Partner Logout successful"
    });
}

async function getUserProfile(req, res) {
    const userModel = require('../models/user.model');
    const likeModel = require('../models/like.model');
    const foodModel = require('../models/food.model');
    
    try {
        const userId = req.userId;
        
        const user = await userModel.findByPk(userId, {
            attributes: { exclude: ['password'] }
        });
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        const likes = await likeModel.findAll({
            where: { userId },
            include: [{
                model: foodModel,
                attributes: ['id', 'name', 'description', 'video', 'foodPartnerId', 'likeCount']
            }]
        });
        
        const likedFoods = likes.map(like => like.Food);
        
        res.status(200).json({
            message: 'User profile fetched successfully',
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                phone: user.phone
            },
            likedFoods
        });
    } catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

async function getFoodPartnerProfile(req, res) {
    const foodModel = require('../models/food.model');
    
    try {
        const foodPartner = await FoodPartner.findByPk(req.foodPartner.id, {
            attributes: { exclude: ['password'] }
        });
        
        if (!foodPartner) {
            return res.status(404).json({ message: 'Food partner not found' });
        }
        
        const foods = await foodModel.findAll({
            where: { foodPartnerId: foodPartner.id }
        });
        
        res.status(200).json({
            message: 'Food partner profile fetched successfully',
            foodPartner: {
                id: foodPartner.id,
                businessname: foodPartner.businessname,
                ownername: foodPartner.ownername,
                email: foodPartner.email,
                phonenumber: foodPartner.phonenumber
            },
            foods
        });
    } catch (error) {
        console.error('Error fetching food partner profile:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

async function getPublicFoodPartnerProfile(req, res) {
    const foodModel = require('../models/food.model');
    
    try {
        const { foodPartnerId } = req.params;
        
        const foodPartner = await FoodPartner.findByPk(foodPartnerId, {
            attributes: { exclude: ['password'] }
        });
        
        if (!foodPartner) {
            return res.status(404).json({ message: 'Food partner not found' });
        }
        
        const foods = await foodModel.findAll({
            where: { foodPartnerId: foodPartnerId }
        });
        
        res.status(200).json({
            message: 'Food partner profile fetched successfully',
            foodPartner: {
                id: foodPartner.id,
                businessname: foodPartner.businessname,
                ownername: foodPartner.ownername,
                email: foodPartner.email,
                phonenumber: foodPartner.phonenumber
            },
            foods
        });
    } catch (error) {
        console.error('Error fetching food partner profile:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = { 
    registerUser, 
    loginUser, 
    logoutUser,
    registerFoodPartner, 
    loginFoodPartner, 
    logoutFoodPartner,
    getUserProfile,
    getFoodPartnerProfile,
    getPublicFoodPartnerProfile
};