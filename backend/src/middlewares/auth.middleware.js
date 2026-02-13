const foodpartnermodel = require('../models/foodpartner.model');
const usermodel = require('../models/user.model');
const jwt = require('jsonwebtoken');

async function authfoodpartnermiddleware(req, res, next) {

    const token = req.cookies.token;
    console.log('authfoodpartnermiddleware - cookies:', req.cookies);
    if(!token) {
        return res.status(401).json({
            message: "Please Login First"
        })
    }

    try{

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        console.log('authfoodpartnermiddleware - decoded:', decoded);

        const foodpartner = await foodpartnermodel.findById(decoded.id)

        req.foodpartner = foodpartner;
        console.log('authfoodpartnermiddleware - foodpartner:', !!foodpartner);
        next()

    }catch(err) {
        return res.status(401).json({
            message: "Invalid Token"
        })
    }
}

async function authusermiddleware(req, res, next) {
    const token = req.cookies.token;
    console.log('authusermiddleware - cookies:', req.cookies);
    if(!token) {
        return res.status(401).json({
            message:"please login first"
        })
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        console.log('authusermiddleware - decoded:', decoded);
        const user = await usermodel.findById(decoded.id)
        console.log('authusermiddleware - user found:', !!user);
        req.user = user;
        next()
    }catch(err){
        return res.status(401).json({
            message:"Invalid token"
        })
    }
}


module.exports = {
    authfoodpartnermiddleware,
    authusermiddleware
}