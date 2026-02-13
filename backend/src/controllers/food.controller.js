const foodmodel = require('../models/food.model');
const storageservice =require('../services/storage.service');
const likeModel = require('../models/likes.model');
const saveModel = require('../models/save.model');
const { v4: uuid} = require("uuid")



async function createfood(req, res) {
    try {
        // validate file and partner
        if (!req.foodpartner) {
            return res.status(401).json({ message: 'Unauthorized: food partner not authenticated' });
        }
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ message: 'No file uploaded. Please attach a file in "video" field.' });
        }

        const fileuploadresult = await storageservice.uploadfile(req.file.buffer, uuid());
        console.log('Image upload result:', fileuploadresult);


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
            video: fileuploadresult?.url,
            foodpartner: req.foodpartner._id
        });

        return res.status(201).json({
            message: 'Food created successfully',
            food: fooditem
        });
    } catch (err) {
        console.error('Create food error:', err);
        // return JSON error so frontend receives structured error
        const status = err.statusCode || 500;
        return res.status(status).json({ message: err.message || 'Internal Server Error' });
    }
}

async function getfooditems(req, res) {
    try {
        // Fetch all food items and populate foodpartner (_id and name)
        const fooditems = await foodmodel.find()
            .populate("foodpartner", "_id name");

        // Optional: ensure video URLs are valid for frontend
        const fooditemsWithFullURLs = fooditems.map(food => ({
            ...food._doc,
            video: typeof food.video === 'string' && food.video.startsWith('http') ? food.video : `http://localhost:3000/${food.video}`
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
    try {
        console.log('likefood - cookies:', req.cookies);
        console.log('likefood - body:', req.body);
        const { foodid } = req.body;
        const user = req.user;
        console.log('likefood - user:', !!user);

        if (!user) {
            return res.status(401).json({ message: 'Unauthorized: please login' });
        }

        const isalreadyliked = await likeModel.findOne({
            user: user._id,
            food: foodid
        });

        if (isalreadyliked) {
            await likeModel.deleteOne({
                user: user._id,
                food: foodid
            });

            await foodmodel.findByIdAndUpdate(foodid, {
                $inc: { likesCount: -1 }
            });

            return res.status(200).json({ message: 'Food item unliked' });
        }

        const like = await likeModel.create({
            user: user._id,
            food: foodid
        });

        await foodmodel.findByIdAndUpdate(foodid, {
            $inc: { likesCount: 1 }
        });

        return res.status(200).json({ message: 'Food item liked', like });
    } catch (err) {
        console.error('likefood error:', err);
        return res.status(500).json({ message: err.message || 'Internal Server Error' });
    }
}

async function savefood(req, res) {
    try {
        console.log('savefood - cookies:', req.cookies);
        console.log('savefood - body:', req.body);
        const { foodid } = req.body;
        const user = req.user;
        console.log('savefood - user:', !!user);

        if (!user) {
            return res.status(401).json({ message: 'Unauthorized: please login' });
        }

        const isalreadysaved = await saveModel.findOne({
            user: user._id,
            food: foodid
        });

        if (isalreadysaved) {
            await saveModel.deleteOne({
                user: user._id,
                food: foodid
            });
            await foodmodel.findByIdAndUpdate(foodid, {
                $inc: { savesCount: -1 }
            });
            return res.status(200).json({ message: 'food unsaved Successfully' });
        }

        const save = await saveModel.create({
            user: user._id,
            food: foodid
        });

        await foodmodel.findByIdAndUpdate(foodid, {
            $inc: { savesCount: 1 }
        });

        return res.status(200).json({ message: 'food saved Successfully', save });
    } catch (err) {
        console.error('savefood error:', err);
        return res.status(500).json({ message: err.message || 'Internal Server Error' });
    }
}


module.exports = {
    createfood,
    getfooditems,
    likefood,
    savefood
}