// create server
const express = require('express');
const cookieparser = require('cookie-parser');
const authroutes = require('./routes/auth.routes');
const foodroutes = require('./routes/food.routes');
const cors = require('cors');
const foodpartnerroutes = require('./routes/food-partner.routes');


const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieparser());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("hello world");
})
app.use('/api/auth', authroutes);
app.use('/api/food', foodroutes);
app.use('/api/food-partner', foodpartnerroutes);
module.exports = app;
