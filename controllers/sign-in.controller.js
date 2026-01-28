const addUser = require('../middlewares/add-user.middleware');
const validationErrors = require('../middlewares/validation-errors.middleware');
const newUserValidator = require('../services/validator/entities/new-user.validator');

module.exports = {
  createUser: [newUserValidator, validationErrors, addUser],
};
