const user=require('../models/user.model.js');
const {hashPassword,comparePassword}=require('../utils/hash.js');
const { generateToken, verifyToken }=require('../utils/token.js');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');

const register=async({name,email,password})=>{
    const existingUser=await user.findOne({email});
    if(existingUser){
        const error=appError.create('User already exists',400,status.Fail);
        return next(error);
    }
    const hashedPassword=await hashPassword(password);
    const newUser=await user.create({name,email,password:hashedPassword});
    const token=await generateToken({id:newUser._id,email:newUser.email,role:newUser.role});
    return {user:newUser,token};
}
const login=async({email,password})=>{
    const existingUser=await user.findOne({email}).select('-__v -createdAt -updatedAt');
    if(!existingUser){
        const error=appError.create('User does not exist',400,status.Fail);
        return next(error);
    }
    const match=await comparePassword(password,existingUser.password);
    if(!match){
        const error=appError.create('Invalid password',400,status.Fail);
        return next(error);
    }
    const token= await generateToken({id:existingUser._id,email:existingUser.email,role:existingUser.role});
    return {user:existingUser,token};
}

module.exports={
    register,
    login
};