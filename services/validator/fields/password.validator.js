const { body } = require('express-validator');

const validatePassword = body('password')
  .matches('(?=.*\\d)')
  .withMessage('password must contain at least 1 digit')
  .matches('(?=.*[A-Z])')
  .withMessage('password must contain at least 1 uppercase character')
  .matches('(?=.*[a-z])')
  .withMessage('password must contain at least 1 lowercase character')
  .matches('(?=.*[^\\w\\d\\s:])([^\\s])')
  .withMessage('password must contain at least 1 special symbol')
  .isLength({
    min: 8,
  })
  .withMessage('password must contain at least 8 characters');

module.exports = validatePassword;
