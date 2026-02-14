const { body, param } = require('express-validator')


exports.updateOrderStatusValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid order id'),

  body('status')
    .isIn(['pending','shipped','canceled'])
    .withMessage('Invalid order status'),
]

exports.getOrderByIdValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid order id'),
]

