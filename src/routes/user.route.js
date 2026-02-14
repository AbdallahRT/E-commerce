const router = require('express').Router()
const controller = require('../controllers/user.controller');
const authMiddleware=require('../middlewares/auth.middleware');
const isAdmin=require('../middlewares/admin.middleware');
const valid=require('../middlewares/validation.middleware');
const Roles=require('../constants/userRole');

router.use(authMiddleware);



router.get('/me', valid, controller.getProfile);
router.put('/me', valid, controller.updateProfile);




router.get('/',isAdmin(Roles.ADMIN), valid, controller.getAllUsers);
router.put('/:id',isAdmin(Roles.ADMIN), valid, controller.updateRole);

module.exports=router;