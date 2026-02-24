const { check } = require('express-validator');

const validateContent = check('content')
  .optional()
  .trim()
  .isLength({ max: 10000 })
  .withMessage('Content cannot exceed 10000 characters');

module.exports = validateContent;
