const { body } = require('express-validator');

const validateConfirmPassword = body('confirm_password')
  .custom((value, { req }) => {
    return value === req.body.password;
  })
  .withMessage('password must match');

module.exports = validateConfirmPassword;
