const mongoose = require('mongoose');

const cartSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
    },
    items:[
        {
            productId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product',
                required:true,
            },
            quantity:{
                type:Number,
                required:true,
            },
            name:{
                type:String,
                required:true,
            },
            price:{
                type:Number,
                required:true,
            }            
        }],
        // TotalPrice:{
        //     type:Number,
        //     default:0,
        // },
    updatedAt:{
        type:Date,
        default:Date.now,
    }
},
  { timestamps: true }
);
const Cart=mongoose.model('Cart',cartSchema);
module.exports=Cart;