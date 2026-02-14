const { body, param } = require('express-validator')


exports.addItemValidator = [
  body('productId')
    .notEmpty()
    .withMessage('Product ID is required'),
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
]

exports.updateItemValidator = [
  body('productId')
    .notEmpty()
    .withMessage('Product ID is required'),
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
]

exports.removeItemValidator = [
  body('productId')
    .notEmpty()
    .withMessage('Product ID is required'),
]
