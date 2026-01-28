const { body } = require('express-validator');

const validateEmail = body('email')
  .trim()
  .isEmail()
  .withMessage('e-mail is not valid');

module.exports = validateEmail;
