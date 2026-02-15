const addUser = require('../middlewares/auth/sign-in.middleware');
const validationErrors = require('../middlewares/utils/validation-errors.middleware');
const newUserValidator = require('../services/validator/entities/new-user.validator');

module.exports = {
  createUser: [newUserValidator, validationErrors, addUser],
};
