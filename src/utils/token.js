const jwt=require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env.js');

const generateToken=async(payload)=>{
    const token = await jwt.sign(payload,JWT_SECRET,{expiresIn:'1h'});
    return token;
}

const verifyToken=(token)=>{
    return jwt.verify(token,JWT_SECRET);
}

module.exports={
    generateToken,
    verifyToken
}