const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    video:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    foodpartner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foodpartner"
    },
    likesCount:{
        type: Number,
        default: 0
    },
    savesCount: {
        type: Number,
        default: 0
    }
})

const foodmodel = mongoose.model("food", foodSchema);
module.exports = foodmodel;