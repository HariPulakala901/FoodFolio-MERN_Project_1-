const foodmodel = require('../models/food.model');
const storageservice =require('../services/storage.service');
const likeModel = require('../models/likes.model');
const saveModel = require('../models/save.model');
const { v4: uuid} = require("uuid")



async function createfood(req, res) {
    // console.log(req.foodpartner);
    // console.log(req.body)
    // console.log(req.file)

    const fileuploadresult = await storageservice.uploadfile(req.file.buffer, uuid()) 

    console.log(fileuploadresult)


    // res.status(201).json({
    // message: "Food item created successfully",
    // partner: req.foodpartner,
    // food: {
    //     name: req.body.name,
    //     description: req.body.description
    // },
    // file: {
    //     filename: req.file.originalname,
    //     mimetype: req.file.mimetype,
    //     size: req.file.size
    // },
    // uploadResult: fileuploadresult
    // });

    const fooditem = await foodmodel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileuploadresult.url,
        foodpartner: req.foodpartner._id
    })

    res.status(201).json({
        message:"Food created successfully",
        food : fooditem
    })
}

async function getfooditems(req, res) {
    try {
        // Fetch all food items and populate foodpartner (_id and name)
        const fooditems = await foodmodel.find()
            .populate("foodpartner", "_id name");

        // Optional: ensure video URLs are valid for frontend
        const fooditemsWithFullURLs = fooditems.map(food => ({
            ...food._doc,
            video: food.video.startsWith('http') ? food.video : `http://localhost:3000/${food.video}`
        }));

        res.status(200).json({
            message: "Food items fetched successfully",
            fooditems: fooditemsWithFullURLs
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}


async function likefood(req, res) {
    const {foodid} = req.body;
    const user = req.user;

    const isalreadyliked = await likeModel.findOne({
        user: user._id,
        food: foodid
    })
    if(isalreadyliked){
        await likeModel.deleteOne({
            user: user._id,
            food: foodid
        })

        await foodmodel.findByIdAndUpdate(foodid, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({
            message: "Food item unliked"
        })
    }
    const like = await likeModel.create({
        user: user._id,
        food: foodid
    })

    await foodmodel.findByIdAndUpdate(foodid, {
        $inc: { likesCount: 1 }
    })

    res.status(200).json({
        message: "Food item liked",
        like
    })
}

async function savefood(req, res) {
    const {foodid} = req.body;
    const user = req.user;

    const isalreadysaved = await saveModel.findOne({
        user: user._id,
        food: foodid
    })

    if(isalreadysaved) {
        await saveModel.deleteOne({
            user: user._id,
            food: foodid
        })
        await foodmodel.findByIdAndUpdate(foodid, {
            $inc: { savesCount: -1 }
        });
        return res.status(200).json({
            message: "food unsaved Successfully"
        })
    }

    const like = await saveModel.create({
        user: user._id,
        food: foodid
    })

    await foodmodel.findByIdAndUpdate(foodid, {
        $inc: { savesCount: 1 }
    })

    res.status(200).json({
        message: "food saved Successfully",
        like
    })
}


module.exports = {
    createfood,
    getfooditems,
    likefood,
    savefood
}