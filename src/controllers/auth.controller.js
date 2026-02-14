const authService = require('../services/auth.service.js');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');

const register = async (req, res) => {
    try{
        const result = await authService.register(req.body);
        res.status(201).json({status:201, data:result});
    }
    catch(err){
        const error=appError.create(err.message,400, status.Fail);
        return next(error);        
    }
}
const login = async (req, res) => {
    try{
        const result = await authService.login(req.body);
        res.status(200).json({status:200, data:result});
    }
    catch(err){
        const error=appError.create(err.message,400, status.Fail);
        return next(error);
    }
}

module.exports = {
    register,
    login
};
