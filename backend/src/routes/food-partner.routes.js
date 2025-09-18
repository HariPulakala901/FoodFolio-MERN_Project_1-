const express = require("express");
const authmiddleware = require("../middlewares/auth.middleware");
const foodpartnercontroller = require("../controllers/food-partner.controller");


const router = express.Router();

// router.get("/:id",
//     authMiddleware.authUserMiddleware,
//     foodpartnercontroller.getfoodpartnerbyid
// )

router.get("/:id", authmiddleware.authusermiddleware, foodpartnercontroller.getfoodpartnerbyid)

module.exports = router;