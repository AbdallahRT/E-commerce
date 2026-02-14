const Order=require('../models/order.model');
const Cart=require('../models/cart.model');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');

const createOrder=async(userId)=>{
    const userCart=await Cart.findOne({userId}).populate('items.productId');
    if(!userCart || userCart.items.length===0){
        const error = appError.create('Cart is empty', 400, status.Fail);
        return next(error);
    }
    const items=userCart.items.map(item=>({
        productId:item.productId._id,
        name:item.productId.name,
        quantity:item.quantity,
        price:item.productId.price
    }));
    const totalPrice=items.reduce((total,item)=>total+item.quantity*item.price,0);
    const newOrder=await Order.create({
        userId,
        items,
        totalPrice
    });
    userCart.items=[];
    await userCart.save();
    return newOrder;
}

const getMyOrders=async(userId)=>{
    return await Order.find({userId});
}

const getOrderById=async(id,userId)=>{
    const orderDetails=await Order.findById(id);
    if(!orderDetails){
        const error = appError.create('Order not found', 404, status.Fail);
        return next(error);
    }
    if(orderDetails.userId.toString()!==userId.toString()){
        const error = appError.create('Unauthorized', 401, status.Fail);
        return next(error);
    }
    return orderDetails;
}

const cancelOrder=async(id,userId)=>{
    const orderDetails=await Order.findById(id);
    if(!orderDetails){
        const error = appError.create('Order not found', 404, status.Fail);
        return next(error);
    }
    if(orderDetails.userId.toString()!==userId.toString()){
        const error = appError.create('Unauthorized', 401, status.Fail);
        return next(error);
    }
    orderDetails.status='canceled';
    await orderDetails.save();
    return orderDetails;
}

const getAllOrders=async()=>{
    return await Order.find();
}

const updateOrderStatus=async(id,status)=>{
    const orderDetails=await Order.findById(id);
    if(!orderDetails){
        const error = appError.create('Order not found', 404, status.Fail);
        return next(error);
    }
    orderDetails.status=status;
    await orderDetails.save();
    return orderDetails;
}

module.exports={
    createOrder,
    getMyOrders,
    getOrderById,
    cancelOrder,
    getAllOrders,
    updateOrderStatus
}

