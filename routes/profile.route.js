const { Router } = require('express');
const profileRouter = Router();
const profileController = require('../controllers/profile.controller');

profileRouter.get('/', profileController.getProfile);
profileRouter.get('/followers', profileController.getFollowers);
profileRouter.get('/followings', profileController.getFollowing);
profileRouter.post('/followings', profileController.followUser);
profileRouter.put('/bio', profileController.updateBio);
profileRouter.delete('/followers', profileController.removeFollower);
profileRouter.delete('/followings', profileController.removeFollowing);

module.exports = profileRouter;
