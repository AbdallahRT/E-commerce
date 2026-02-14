const service = require('../services/cart.service');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');
const getCart = async (req, res, next) => {
  try {
    const cart = await service.getCart(req.user.id);
    res.status(200).json(cart);
  } catch (err) {
    const error = appError.create(err.message, 400, status.Fail);
    return next(error);
  }
};


const addItem = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;
    const cart = await service.addItem({ userId, productId, quantity });
    res.status(200).json({ status: 200, data: cart });
  } catch (err) {
    const error = appError.create(err.message, 400, status.Fail);
    return next(error);
  }
};


const updateItemQuantity = async (req, res, next) => {
    const userId = req.user.id;
    const { productId, quantity } = req.body;
    try {
        const cart = await service.updateItemQuantity({ userId, productId, quantity });
        res.status(200).json({ status: 200, data: cart });
    } catch (err) {
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
};

const removeItem = async (req, res, next) => {
    const userId = req.user.id;
    const { productId } = req.body;
    try {
        const cart = await service.removeItem({ userId, productId });
        res.status(200).json({ status: 200, data: cart });
    } catch (err) {
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
};

module.exports = {
    getCart,
    addItem,
    updateItemQuantity,
    removeItem
};
