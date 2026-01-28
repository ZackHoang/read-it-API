const validateConfirmPassword = require('../fields/confirm-password.validator');
const validateEmail = require('../fields/email.validator');
const validatePassword = require('../fields/password.validator');
const validateUsername = require('../fields/username.validator');

const newUserValidator = [
  validateEmail,
  validateUsername,
  validatePassword,
  validateConfirmPassword,
];

module.exports = newUserValidator;
