    const express = require('express');
    const authcontroller = require('../controllers/auth.controller');



    const router = express.Router();

    // user auth API's
    router.post('/user/register', authcontroller.registerUser);
    router.post('/user/login', authcontroller.loginUser); 
    router.get('/user/logout', authcontroller.logoutUser);


    // foodpartner auth API's
    router.post('/foodpartner/register', authcontroller.registerfoodpartner);
    router.post('/foodpartner/login', authcontroller.loginfoodpartner); 
    router.get('/foodpartner/logout', authcontroller.logoutfoodpartner);

    module.exports = router;