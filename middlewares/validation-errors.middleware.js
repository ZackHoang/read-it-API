const { validationResult, matchedData } = require('express-validator');
const FailResponse = require('../utils/fail-response');
const extractErrors = require('../utils/extract-validation-errors');

const validationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorFields = extractErrors(errors.array());
    return res.status(400).json(new FailResponse(errorFields));
  }
  req.validatedFields = matchedData(req);
  next();
};

module.exports = validationErrors;
