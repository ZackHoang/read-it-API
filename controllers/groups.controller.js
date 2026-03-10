const isAuthenticated = require('../middlewares/auth/is-authenticated.middleware');
const addGroup = require('../middlewares/groups/add-group.middleware');
const joinGroup = require('../middlewares/groups/join-group.middleware');
const validationErrors = require('../middlewares/utils/validation-errors.middleware');
const newGroupValidator = require('../services/validator/entities/new-group.validator');
const validateGroupID = require('../services/validator/fields/group-id.validator');

module.exports = {
  addGroup: [isAuthenticated, newGroupValidator, validationErrors, addGroup],
  joinGroup: [isAuthenticated, validateGroupID, validationErrors, joinGroup],
};
