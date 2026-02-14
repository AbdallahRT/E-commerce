const product= require('../models/product.model.js');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');

const getProducts=async(req,res)=>{
    return await product.find().select('-__v');
}

const getProductById= async (id)=>{
    if (!id.match(/^[0-9a-fA-F]{24}$/))
    {
        const error = appError.create('Invalid id', 400, status.Fail);
        return next(error);
    }     const productData=await product.findById(id).select('-__v');
    if (!productData)
    {
        const error = appError.create('Product not found', 404, status.Fail);
        return next(error);
    } 
    return  productData
}

const createProduct=async( data )=>{
    const newProduct= await product.create(data).select('-__v');
    return newProduct;
}

const updateProductById=async(id, data)=>{
    if (!id.match(/^[0-9a-fA-F]{24}$/))
    {
        const error = appError.create('Invalid id', 400, status.Fail);
        return next(error);
    } 
    const updatedProduct=await product.findByIdAndUpdate(id,data,{new:true}).select('-__v');
    if (!updatedProduct)
    {
        const error = appError.create('Product not found', 404, status.Fail);
        return next(error);
    }
    return updatedProduct;
}

const deleteProductById=async(id)=>{
    if (!id.match(/^[0-9a-fA-F]{24}$/))
    {
        const error = appError.create('Invalid id', 400, status.Fail);
        return next(error);
    } 
    const deletedProduct=await product.findByIdAndDelete(id).select('-__v');
    if (!deletedProduct)
    {
        const error = appError.create('Product not found', 404, status.Fail);
        return next(error);
    } 
    return  deletedProduct
}


module.exports={
    getProducts,
    getProductById,
    createProduct,
    updateProductById,
    deleteProductById
}