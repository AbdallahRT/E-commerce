const Order = require('../models/order.model.js');
const Cart = require('../models/cart.model.js');

const checkOrderOwnership =async (req, res, next) => {
    const userId=req.user._id;
    const orderId=req.params.orderId;

    const order= await Order.findById(orderId);
    if(!order){
        return res.status(404).json({status:404, message:'Order not found'});
    }
    if(order.user.toString() !== userId.toString()){
        return res.status(403).json({status:403, message:'Forbidden'});
    }
    req.order=order;
    next();
}

module.exports={
    checkOrderOwnership,
}