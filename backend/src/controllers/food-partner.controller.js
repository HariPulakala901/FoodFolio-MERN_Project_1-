// const foodpartnermodel = require('../models/foodpartner.model');
// const foodmodel = require('../models/food.model');

// async function getfoodpartnerbyid(req, res) {
//     const foodpartnerid = req.params.id;

//     const foodpartner = await foodpartnermodel.findById(foodpartnerid)
//     const fooditemsbyfoodpartner = await foodmodel.find({ foodpartner: foodpartnerid });

//     if(!foodpartner) {
//         return res.status(404).json({
//             message: "Food Partner Not Found"
//         });
//     }

//     res.status(200).json({
//         message: "Food Partner Retrived Successfully",
//         foodpartner:{
//             ...foodpartner.toObject(),
//             fooditems: fooditemsbyfoodpartner
//         }
//     });
// }

// module.exports = {
//     getfoodpartnerbyid
// };








const mongoose = require("mongoose");
const foodpartnermodel = require('../models/foodpartner.model');
const foodmodel = require('../models/food.model');

async function getfoodpartnerbyid(req, res) {
    const foodpartnerid = req.params.id;

    // Defensive: Check for valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(foodpartnerid)) {
        return res.status(400).json({
            message: "Invalid Food Partner ID"
        });
    }

    const foodpartner = await foodpartnermodel.findById(foodpartnerid)
    const fooditemsbyfoodpartner = await foodmodel.find({ foodpartner: foodpartnerid });

    if(!foodpartner) {
        return res.status(404).json({
            message: "Food Partner Not Found"
        });
    }

    res.status(200).json({
        message: "Food Partner Retrieved Successfully",
        foodpartner:{
            ...foodpartner.toObject(),
            fooditems: fooditemsbyfoodpartner
        }
    });
}

module.exports = {
    getfoodpartnerbyid
};