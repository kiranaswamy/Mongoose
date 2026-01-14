const express = require('express');
const app = express();
const mongoose = require('mongoose')
require('dotenv').config();

const productRoute = require('./route/productRoute');
const userRoute = require('./route/userRoute');
const cartRoute = require('./route/cartRoute');
const orderRoute = require('./route/orderRoute')


app.use(express.json());

app.use('/api',productRoute);
app.use('/api',userRoute);
app.use('/api',cartRoute);
app.use('/app',orderRoute);


mongoose.connect(process.env.URL)
.then(res =>{
     console.log('MongoDB connected');
     app.listen(3000,(
         console.log('running in 3000')
     ))
}).catch(err =>{
    console.log(err)
})