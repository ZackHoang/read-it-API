const { body } = require('express-validator');

const validateGroupName = body('name')
  .trim()
  .isLength({ min: 3, max: 21 })
  .withMessage('Name must be between 3 and 21 characters')
  .matches('^[a-zA-Z0-9_]*$')
  .withMessage('Name can only contains characters, numbers and underscores');

module.exports = validateGroupName;
