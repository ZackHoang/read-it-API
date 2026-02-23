const { check } = require('express-validator');

const validateBio = check('bio')
  .trim()
  .notEmpty()
  .withMessage('Bio cannot be empty')
  .isLength({ max: 200 })
  .withMessage('Bio must not exceed 200 characters');

module.exports = validateBio;
