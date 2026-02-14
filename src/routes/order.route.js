const controller = require('../controllers/order.controller');
const router = require('express').Router();
const authMiddleware = require('../middlewares/auth.middleware');
const isAdmin = require('../middlewares/admin.middleware');
const valid = require('../middlewares/validation.middleware');
const Roles = require('../constants/userRole.js');
const orderValidator = require('../validators/order.validator');
const ownerShip=require('../middlewares/ownerShip.middleware.js');
router.use(authMiddleware);



router.get('/', valid, controller.getMyOrders);
router.get('/:id', orderValidator.getOrderByIdValidator, valid, controller.getOrderById);
router.post('/', valid, controller.createOrder);
router.post('/:id/cancel', orderValidator.getOrderByIdValidator, valid, controller.cancelOrder);


router.get('/admin/all',isAdmin(Roles.ADMIN), controller.getAllOrders);
router.put('/:id',isAdmin(Roles.ADMIN), orderValidator.updateOrderStatusValidator, valid, controller.updateOrderStatus);


module.exports = router;
