const Cart = require('../models/cart.model');
const Product = require('../models/product.model');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');

const ensureItemDetails = async (cart) => {
    const missingIds = cart.items
        .filter((item) => !item.name || item.price === undefined || item.price === null)
        .map((item) => item.productId);

    if (missingIds.length === 0) {
        return;
    }

    const products = await Product.find({ _id: { $in: missingIds } }).select('name price');
    const productMap = new Map(products.map((p) => [p._id.toString(), p]));

    cart.items.forEach((item) => {
        if (!item.name || item.price === undefined || item.price === null) {
            const product = productMap.get(item.productId.toString());
            if (product) {
                item.name = product.name;
                item.price = product.price;
            }
        }
    });
};

const getCart = async (userId) => {
    let userCart = await Cart.findOne({ userId }).populate('items.productId').select('-__v ');
    if (!userCart) {
        userCart = await Cart.create({ userId, items: [] }).select('-__v ');
    }
    return userCart;
};

const addItem = async ({ userId, productId, quantity = 1 }) => {
    let cart = await Cart.findOne({ userId });
    const productData = await Product.findById(productId);
    if (!productData) {
        const error = appError.create('Product not found', 404, status.Fail);
        throw error;
    }
    if (productData.stock < quantity) {
        const error = appError.create('Insufficient quantity', 400, status.Fail);
        throw error;
    }
    const item={
        productId,
        quantity,
        name: productData.name,
        price: productData.price
    }
    if (!cart) {
        cart = await Cart.create({
        userId,
        items: [item]
        });
        cart.updatedAt = Date.now();
        await cart.save();
        productData.stock -= quantity;
        await productData.save();
        return cart;
    }

    const itemIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId
    );

    if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
        if (!cart.items[itemIndex].name || cart.items[itemIndex].price === undefined || cart.items[itemIndex].price === null) {
            cart.items[itemIndex].name = productData.name;
            cart.items[itemIndex].price = productData.price;
        }
    } else {
        cart.items.push(item);
    }
    await ensureItemDetails(cart);
    productData.stock -= quantity;
    await productData.save();
    cart.updatedAt = Date.now();
    await cart.save();
    return cart;
};

const updateItemQuantity = async ({ userId, productId, quantity }) => {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
        const error = appError.create('Cart not found', 404, status.Fail);
        throw error;
    }
    const productData = await Product.findById(productId);
    if (!productData) {
        const error = appError.create('Product not found', 404, status.Fail);
        throw error;
    }

    const itemIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId
    );
    
    if (itemIndex > -1) {
        const currentQty = cart.items[itemIndex].quantity;
        if (quantity <= 0) {
            cart.items.splice(itemIndex, 1);
            productData.stock += currentQty;
        } else {
            const delta = quantity - currentQty;
            if (delta > 0 && delta > productData.stock) {
                const error = appError.create('Insufficient quantity', 400, status.Fail);
                throw error;
            }
            cart.items[itemIndex].quantity = quantity;
            if (delta > 0) {
                productData.stock -= delta;
            } else if (delta < 0) {
                productData.stock += Math.abs(delta);
            }
        }
    } else {
        const error = appError.create('Item not found in cart', 404, status.Fail);
        throw error;
    }
    await ensureItemDetails(cart);
    await productData.save();
    cart.updatedAt = Date.now();
    await cart.save();
    return cart;
};

const removeItem = async ({ userId, productId }) => {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
        const error = appError.create('Cart not found', 404, status.Fail);
        throw error;
    }
    
    const productData = await Product.findById(productId);
    if (!productData) {
        const error = appError.create('Product not found', 404, status.Fail);
        throw error;
    }
    const existingItem = cart.items.find((item) => item.productId.toString() === productId);
    if (!existingItem) {
        const error = appError.create('Item not found in cart', 404, status.Fail);
        throw error;
    }
    productData.stock += existingItem.quantity;
    await productData.save();

    cart.items = cart.items.filter(
        (item) => item.productId.toString() !== productId
    );
    
    await ensureItemDetails(cart);
    cart.updatedAt = Date.now();
    await cart.save();
    return cart;
};

module.exports = {
    getCart,
    addItem,
    updateItemQuantity,
    removeItem
};
