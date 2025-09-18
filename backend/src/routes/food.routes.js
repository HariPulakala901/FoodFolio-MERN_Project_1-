const express = require('express');
const foodcontroller = require('../controllers/food.controller');
const authmiddleware = require('../middlewares/auth.middleware');
const router = express.Router();
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage(),

})



/*POST /api/food/ [protected]*/
router.post('/',authmiddleware.authfoodpartnermiddleware,upload.single("video"), foodcontroller.createfood);


/*GET /api/food/ [protected] */
router.get("/", authmiddleware.authusermiddleware, foodcontroller.getfooditems)


router.post('/like', authmiddleware.authusermiddleware, foodcontroller.likefood);


router.post('/save', authmiddleware.authusermiddleware, foodcontroller.savefood);


// router.get("food-partner/:id", authmiddleware.authusermiddleware, foodcontroller.getfoodpartnerbyid)


module.exports = router;