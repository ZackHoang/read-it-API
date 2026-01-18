const ErrorResponse = require('../utils/error-response');

const errorHandler = (err, req, res) => {
  res.status(err.status).json(new ErrorResponse(err.message));
};

module.exports = errorHandler;
