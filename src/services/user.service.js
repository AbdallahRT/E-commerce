const User=require('../models/user.model');
const {hashPassword}=require('../utils/hash');

const getProfile=async(userId)=>{
    const userProfile=await User.findById(userId)
    .select('-password -__v');
    return userProfile;
}

const updateProfile=async(userId,{name,email,password})=>{
    const userProfile=await User.findById(userId);
    if(name) userProfile.name=name;
    if(email) userProfile.email=email;
    if(password) userProfile.password=await hashPassword(password);
    userProfile.updatedAt=Date.now();
    await userProfile.save();
    return userProfile;
}

const getAllUsers=async()=>{
    const users=await User.find().select('-password');
    return users;
}

const updateRole=async(userId,role)=>{
    const userProfile=await User.findById(userId);
    userProfile.role=role;
    await userProfile.save();
    return userProfile;
}

module.exports={
    getProfile,
    updateProfile,
    getAllUsers,
    updateRole
}