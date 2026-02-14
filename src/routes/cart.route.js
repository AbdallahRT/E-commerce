const router= require('express').Router();
const controller = require('../controllers/cart.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const valid = require('../middlewares/validation.middleware');
const cartValidator = require('../validators/cart.validator');
router.use(authMiddleware);


router.get('/', controller.getCart);
router.post('/items',cartValidator.addItemValidator,valid, controller.addItem);
router.put('/items',cartValidator.updateItemValidator,valid, controller.updateItemQuantity);
router.delete('/items',cartValidator.removeItemValidator,valid, controller.removeItem);

module.exports = router;