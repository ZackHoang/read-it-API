const { body } = require('express-validator');

const validateStatus = body('status')
  .isIn(['DRAFT', 'POSTED'])
  .withMessage('Status must either be DRAFT or POSTED');

module.exports = validateStatus;
