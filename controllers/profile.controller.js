const getProfile = require('../middlewares/profile/get-profile.middleware');
const isAuthenticated = require('../middlewares/auth/is-authenticated.middleware');
const getFollowers = require('../middlewares/profile/get-followers.middleware');
const followUser = require('../middlewares/profile/follow-user.middleware');
const userValidator = require('../services/validator/entities/user.validator');
const validationErrors = require('../middlewares/utils/validation-errors.middleware');
const removeFollower = require('../middlewares/profile/remove-follower.middleware');
const removeFollowing = require('../middlewares/profile/remove-following.middleware');
const getFollowing = require('../middlewares/profile/get-following.middleware');

module.exports = {
  getProfile: [isAuthenticated, getProfile],
  getFollowers: [isAuthenticated, getFollowers],
  getFollowing: [isAuthenticated, getFollowing],
  followUser: [isAuthenticated, userValidator, validationErrors, followUser],
  removeFollower: [
    isAuthenticated,
    userValidator,
    validationErrors,
    removeFollower,
  ],
  removeFollowing: [
    isAuthenticated,
    userValidator,
    validationErrors,
    removeFollowing,
  ],
};
