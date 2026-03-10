const { body } = require('express-validator');

const validateGroupID = body('group_id')
  .trim()
  .isUUID()
  .withMessage('Group ID is invalid');

module.exports = validateGroupID;
