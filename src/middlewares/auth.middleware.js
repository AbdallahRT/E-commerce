const jwt= require('jsonwebtoken');
const User = require('../models/user.model.js');
const {  verifyToken }=require('../utils/token.js');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');
const check = async (req, res, next) => {
  try {
    const header = req.headers['authorization'] || req.headers['Authorization']
    if (!header || !header.startsWith('Bearer ')) {
      const error=appError.create("Unauthorized",401,status.Fail)
      return next(error);
    }
    
    const token = header.split(' ')[1]
    const decoded = verifyToken(token)

    const user = await User.findById(decoded.id).select('-password')
    if (!user) {
      const error=appError.create("User not found",401,status.Fail)
      return next(error);
    }
    req.user = user
    
    next()
  } catch (err) {
    const error=appError.create(err.message,401,status.Fail)
    next(error);
  }
}
module.exports = check;