const { Router } = require('express');
const logOutRouter = Router();
const logOutController = require('../controllers/log-out.controller');

logOutRouter.get('/', logOutController.logOut);

module.exports = logOutRouter;
