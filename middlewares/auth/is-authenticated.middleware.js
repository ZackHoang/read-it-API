const errorResponse = require('../../utils/error-response');

const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    next();
  } else {
    throw errorResponse(403, 'You are not authenticated');
  }
};

module.exports = isAuthenticated;
