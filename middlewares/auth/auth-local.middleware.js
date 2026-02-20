const passport = require('passport');
const {
  localStrategy,
  serialize,
  deserialize,
} = require('../../services/auth-strategies/local.auth');
const errorResponse = require('../../utils/error-response');
const sucessResponse = require('../../utils/sucess-response');

const authLocal = (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(400).json(errorResponse(400, info.message));
    }
    req.login(user, () => {
      return res.json(sucessResponse(null));
    });
  })(req, res, next);
};

module.exports = authLocal;
