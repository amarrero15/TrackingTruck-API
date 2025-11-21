const router = require('express').Router();
const categoriesCtrl = require('../controllers/drivers.controller');


router.post('/conductores', categoriesCtrl.addDriver);
router.get('/conductores', categoriesCtrl.getDrivers);
router.get('/conductores/:id', categoriesCtrl.getDriver);
router.patch('/conductores', categoriesCtrl.updateCategory);
router.delete('conductores/:id', categoriesCtrl.deleteCategory);
module.exports = router;