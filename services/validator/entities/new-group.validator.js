const validateBio = require('../fields/bio.validator');
const validateGroupName = require('../fields/group-name.validator');

const newGroupValidator = [validateGroupName, validateBio];

module.exports = newGroupValidator;
