const mongoose = require('mongoose');
const userRole=require('../constants/userRole.js')
const valid = require('validator');
 
const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        unique:true,
        required:true,
        validate:[valid.isEmail,'please enter a valid email']
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:[userRole.USER,userRole.ADMIN],
        default:userRole.USER,
    },
    createdAt:{
        type:Date,
        default:Date.now,
    }
},
  { timestamps: true }
);

const User=mongoose.model('User',userSchema);
module.exports=User;