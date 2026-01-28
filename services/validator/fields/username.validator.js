const { body } = require('express-validator');

const validateUsername = body('username')
  .trim()
  .isLength({
    min: 4,
    max: 32,
  })
  .withMessage('username must be between 4 to 32 characters long');

module.exports = validateUsername;
