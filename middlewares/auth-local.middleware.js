const passport = require('passport');
const SucessResponse = require('../utils/sucess-response');
const {
  localStrategy,
  serialize,
  deserialize,
} = require('../services/auth-strategies/local.auth');
const ErrorResponse = require('../utils/error-response');
const errorResponse = require('../utils/error-response');

const authLocal = (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(400).json(errorResponse(info.message));
    }
    req.login(user, () => {
      return res.json(new SucessResponse(null));
    });
  })(req, res, next);
};

module.exports = authLocal;
