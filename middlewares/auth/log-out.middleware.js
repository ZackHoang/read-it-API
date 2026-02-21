const sucessResponse = require('../../utils/sucess-response');

const logOut = (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      next(err);
    }
    res.json(sucessResponse(null));
  });
};

module.exports = logOut;
