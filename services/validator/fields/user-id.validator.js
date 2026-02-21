const { body } = require('express-validator');

const validateUserID = body('user_id')
  .trim()
  .isUUID()
  .withMessage('User ID is invalid');

module.exports = validateUserID;
