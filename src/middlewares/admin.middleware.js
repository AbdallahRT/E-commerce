const appError = require('../utils/errorHandler.js');
const status = require('../constants/httpStatus.js');
const isAdmin = (...roles) => {
    return (req, res, next) => {
        if (req.user ){
            if(roles.includes(req.user.role)) {
                return next();
            }else{
                const error=appError.create("Unauthorized",401,status.Fail)
                return next(error);
            }
        }
        const error=appError.create("Forbidden",403,status.Fail)
        next(error);
    };
};

module.exports = isAdmin;
