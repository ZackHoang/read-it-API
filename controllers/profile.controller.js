const getProfile = require('../middlewares/profile/get-profile.middleware');
const isAuthenticated = require('../middlewares/auth/is-authenticated.middleware');
const getFollowers = require('../middlewares/profile/get-followers.middleware');
const followUser = require('../middlewares/profile/follow-user.middleware');
const validationErrors = require('../middlewares/utils/validation-errors.middleware');
const removeFollower = require('../middlewares/profile/remove-follower.middleware');
const removeFollowing = require('../middlewares/profile/remove-following.middleware');
const getFollowing = require('../middlewares/profile/get-following.middleware');
const validateUserID = require('../services/validator/fields/user-id.validator');
const validateBio = require('../services/validator/fields/bio.validator');
const updateBio = require('../middlewares/profile/update-bio.middleware');

module.exports = {
  getProfile: [isAuthenticated, getProfile],
  getFollowers: [isAuthenticated, getFollowers],
  getFollowing: [isAuthenticated, getFollowing],
  followUser: [isAuthenticated, validateUserID, validationErrors, followUser],
  removeFollower: [
    isAuthenticated,
    validateUserID,
    validationErrors,
    removeFollower,
  ],
  removeFollowing: [
    isAuthenticated,
    validateUserID,
    validationErrors,
    removeFollowing,
  ],
  updateBio: [isAuthenticated, validateBio, validationErrors, updateBio],
};
