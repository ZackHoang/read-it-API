const { validationResult, matchedData } = require('express-validator');
const extractErrors = require('../../utils/extract-validation-errors');
const failResponse = require('../../utils/fail-response');

const validationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorFields = extractErrors(errors.array());
    return res.status(400).json(failResponse(errorFields));
  }
  req.validatedFields = matchedData(req);
  next();
};

module.exports = validationErrors;
