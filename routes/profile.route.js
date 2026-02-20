const { Router } = require('express');
const profileRouter = Router();
const profileController = require('../controllers/profile.controller');

profileRouter.get('/', profileController.getProfile);
profileRouter.get('/', profileController.getFollowers);

module.exports = profileRouter;
