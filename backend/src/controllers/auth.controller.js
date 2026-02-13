const userModel = require('../models/user.model');
const foodpartnermodel = require('../models/foodpartner.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


async function registerUser(req, res) {
    const{Fullname, email, password} = req.body;

    const isuseralreadyexists = await userModel.findOne({
        email
    })
    if(isuseralreadyexists){
        return res.status(400).json({
            message: "User Already Exists"
        })
    }

    const hashedpassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        Fullname, 
        email, 
        password:hashedpassword
    })


    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    // Set cookie with dev-friendly options so browser sends it on localhost
    res.cookie("token", token, { httpOnly: true, sameSite: 'lax' })

    res.status(201).json({
        message: "User Registered Successfully",
        user:{
            _id: user._id,
            email: user.email,
            Fullname: user.Fullname
        }
    })
}

async function loginUser(req, res) {
    try{
        const {email, password} = req.body;

        const user = await userModel.findOne({
            email
        })
        if(!user){
            return res.status(400).json({
                message : "Invalid email or Password"
            })
        }

        const ispasswordvalid = await bcrypt.compare(password, user.password);

        if(!ispasswordvalid){
            return res.status(400).json({
                message : "Invalid email or Password"
            })
        }
        
        const token = jwt.sign({
            id: user._id,
        }, process.env.JWT_SECRET)

        res.cookie("token", token, { httpOnly: true, sameSite: 'lax' })
        res.status(200).json({
            message: "User Logged In Successfully",
            user:{
                _id : user._id,
                email : user.email,
                //fullname : user.fullname
            }
        });
    } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
}

async function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "User Logged Out Successfully"
    })
}

// async function registerfoodpartner(req, res) {
//     const {name, email, password, phone, address} = req.body;

//     const isaccountalreadyexists = await foodpartnermodel.findOne({
//         email
//     })
//     if(isaccountalreadyexists){
//         return res.status(400).json({
//             message:"Account Already Exists"
//         })
//     }

//     const hashedpassword = await bcrypt.hash(password, 10);
    
//     const foodpartner = await foodpartnermodel.create({
//         name, 
//         email,
//         password: hashedpassword,
//         phone,
//         address
//     })

//     const token = jwt.sign({
//         id: foodpartner._id,
//     }, process.env.JWC_SECRET)

//     res.cookie("token", token)

//     res.status(201).json({
//         message: "Account Registered Successfully",
//         foodpartner:{
//             _id: foodpartner._id,
//             email: foodpartner.email,
//             name: foodpartner.name,
//             address: foodpartner.address,
//             phone: foodpartner.phone 
//         }
//     })
// }
async function registerfoodpartner(req, res) {
  try {
    const { name, email, password, phone, address } = req.body;

    // Check if email or phone already exists
    const existing = await foodpartnermodel.findOne({ $or: [{ email }, { phone }] });
    if (existing) {
      return res.status(400).json({
        message: existing.email === email ? "Email already exists" : "Phone already exists"
      });
    }

    const hashedpassword = await bcrypt.hash(password, 10);

    const foodpartner = await foodpartnermodel.create({
      name,
      email,
      password: hashedpassword,
      phone,
      address
    });

    const token = jwt.sign({ id: foodpartner._id }, process.env.JWT_SECRET);
    res.cookie("token", token, { httpOnly: true, sameSite: 'lax' });

    res.status(201).json({
      message: "Account Registered Successfully",
      foodpartner: {
        _id: foodpartner._id,
        email: foodpartner.email,
        name: foodpartner.name,
        address: foodpartner.address,
        phone: foodpartner.phone
      }
    });

  } catch (error) {
    console.error("Register Food Partner Error:", error);
    // Handle MongoDB duplicate key error explicitly
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({ message: `${field} already exists` });
    }
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
}

async function loginfoodpartner(req, res) {
    const {email, password} = req.body;
    const foodpartner = await foodpartnermodel.findOne({
        email
    })
    if(!foodpartner){
        return res.status(400).json({
            message : "Invalid email or Password"
        })
    }
    const ispasswordvalid = await bcrypt.compare(password, foodpartner.password);
    if(!ispasswordvalid){
        return res.status(400).json({
            message : "Invalid email or Password"
        })
    }
    const token = jwt.sign({
        id: foodpartner._id,
    }, process.env.JWT_SECRET)
    res.cookie("token", token, { httpOnly: true, sameSite: 'lax' })
    res.status(200).json({
        message: "Food Partner Logged In Successfully",
        foodpartner:{
            _id : foodpartner._id,
            email : foodpartner.email,
            name : foodpartner.name
        }
    })
}

async function logoutfoodpartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Account Logged Out Successfully"
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerfoodpartner,
    loginfoodpartner,
    logoutfoodpartner
}