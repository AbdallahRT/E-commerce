const service = require('../services/product.service.js');
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');

const getProducts=async(req,res,next)=>{
    try{
        const products=await service.getProducts();
        res.status(200).json({status:200, data:products});
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}

const getProductById=async(req,res,next)=>{
    try{
        const { id } = req.params;
        const productData=await service.getProductById(id);
        res.status(200).json({status:200, data:productData});
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}

const createProduct=async(req,res,next)=>{
    try{
        const newProduct=await service.createProduct(req.body);
        res.status(201).json({status:201, data:newProduct});
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}

const updateProductById=async(req,res,next)=>{
    try{
        const { id } = req.params;
        const updatedProduct=await service.updateProductById(id, req.body);
        res.status(200).json({status:200, data:updatedProduct});    
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}

const deleteProductById=async(req,res,next)=>{
    try{
        const { id } = req.params;
        await service.deleteProductById(id);
        res.status(200).json({ status: 200, message: 'Product deleted successfully' });
    }catch(err){
        const error = appError.create(err.message, 400, status.Fail);
        return next(error);
    }
}


module.exports={
    getProducts,
    getProductById,
    createProduct,
    updateProductById,
    deleteProductById
}