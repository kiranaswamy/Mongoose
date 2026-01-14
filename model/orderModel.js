const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const orderSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    item:[
        {productId:{
            type:mongoose.Schema.type.ObjectId,
            res:'Product'
        },
        quantity:Number
    }
    ],
    totalAmount:{
        typr:Number,
        required:true
    },
    status:{
        type:String,
        default:placed
    }
},{timeStamp:true});

module.exports = mongoose.model('Order',orderSchema)