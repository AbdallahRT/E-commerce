const { body, param } = require('express-validator')

exports.createProductValidator = [
  body('name')
    .notEmpty()
    .withMessage('Product name is required'),

  body('price')
    .isFloat({ gt: 0 })
    .withMessage('Price must be greater than 0'),

  body('stock')
    .isInt({ min: 0 })
    .withMessage('Stock must be 0 or more'),
]

exports.updateProductValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid product id'),

  body('name')
    .optional()
    .notEmpty(),

  body('price')
    .optional()
    .isFloat({ gt: 0 }),

  body('stock')
    .optional()
    .isInt({ min: 0 }),
]
