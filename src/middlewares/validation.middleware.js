const { validationResult } = require('express-validator')
const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');

const validate = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    const error = appError.create(errors.array()[0].msg, 400, status.Fail)
    return next(error)
  }
  next()
}

module.exports = validate
