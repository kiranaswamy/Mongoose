const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const User = require('./userModel');
const Product = require('./productModel')

let cartSchema = new Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    item:[{
        productId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Product',
            required:true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
      }
    }],
    totalAmount:{
        type:Number,
        default:0
    }
})

module.export = mongoose.model('Cart',cartSchema)