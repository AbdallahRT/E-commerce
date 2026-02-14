const router = require('express').Router();
const productValidator = require('../validators/product.validator.js');
const { getProducts, getProductById, createProduct, updateProductById, deleteProductById } = require('../controllers/product.controller.js');
const authMiddleware = require('../middlewares/auth.middleware.js');
const isAdmin = require('../middlewares/admin.middleware.js');
const Roles = require('../constants/userRole.js');
const valid = require('../middlewares/validation.middleware.js');

router.get('/' ,getProducts);
router.get('/:id', getProductById);

router.use(authMiddleware);

router.post('/', isAdmin(Roles.ADMIN),productValidator.createProductValidator, valid, createProduct);
router.put('/:id', isAdmin(Roles.ADMIN), productValidator.updateProductValidator, valid, updateProductById);
router.delete('/:id', isAdmin(Roles.ADMIN), deleteProductById);

module.exports = router;