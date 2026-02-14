const service = require('../services/user.service.js');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');

const getProfile = async (req, res) => {
    try {
        const userProfile = await service.getProfile(req.user._id);
        res.status(200).json({ status: 200, data: userProfile });
    } catch (err) {
        const error=appError.create(err.massage,404,status.Fail)
        return next(error);
    }
}

const updateProfile = async (req, res) => {
    try{
        const userProfile = await service.updateProfile(req.user._id, req.body);
        res.status(200).json({ status: 200, data: userProfile });
    }catch(err){
        const error=appError.create(err.massage,400,status.Fail)
        return next(error);
    }
}

const getAllUsers = async (req, res) => {
    try{
        const users = await service.getAllUsers();
        res.status(200).json({ status: 200, data: users });
    }catch(err){
        const error=appError.create(err.massage,400,status.Fail)
        return next(error);
    }
}

const updateRole = async (req, res) => {
    try{
        const userProfile = await service.updateRole(req.params.id, req.body.role);
        res.status(200).json({ status: 200, data: userProfile });
    }catch(err){
        const error=appError.create(err.massage,400,status.Fail)
        return next(error);
    }
}

module.exports = {
    getProfile,
    updateProfile,
    getAllUsers,
    updateRole
}