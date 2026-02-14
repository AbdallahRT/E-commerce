const service = require('../services/order.service');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');

const createOrder=async(req,res)=>{
    try{
        const newOrder=await service.createOrder(req.user._id);
        res.status(201).json({status:201, data:newOrder});
    }catch(err){
        res.status(400).json({status:400, message:err.message});
    }
}

const getMyOrders=async(req,res)=>{
    try{
        const orders=await service.getMyOrders(req.user._id);
        res.status(200).json({status:200, data:orders});
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}

const getOrderById=async(req,res)=>{
    try{
        const orderDetails=await service.getOrderById(req.params.id,req.user._id);
        res.status(200).json({status:200, data:orderDetails});
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}

const cancelOrder=async(req,res)=>{
    try{
        const cancelledOrder=await service.cancelOrder(req.params.id,req.user._id);
        res.status(200).json({status:200, data:cancelledOrder});
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}

const getAllOrders=async(req,res)=>{
    try{
        const orders=await service.getAllOrders();
        res.status(200).json({status:200, data:orders});
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}

const updateOrderStatus=async(req,res)=>{
    try{
        const updatedOrder=await service.updateOrderStatus(req.params.id,req.body.status);
        res.status(200).json({status:200, data:updatedOrder});
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}

module.exports={
    createOrder,
    getMyOrders,
    getOrderById,
    cancelOrder,
    getAllOrders,
    updateOrderStatus
}
