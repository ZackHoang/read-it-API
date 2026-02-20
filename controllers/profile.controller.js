const getProfile = require('../middlewares/profile/get-profile.middleware');
const isAuthenticated = require('../middlewares/auth/is-authenticated.middleware');

module.exports = {
  getProfile: [isAuthenticated, getProfile],
  getFollowers: [isAuthenticated],
};
