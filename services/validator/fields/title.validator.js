const { body } = require('express-validator');

const validateTitle = body('title')
  .trim()
  .isLength({ max: 300 })
  .withMessage('Title cannot exceed 300 characters');

module.exports = validateTitle;
