const validateContent = require('../fields/content.validator');
const validateStatus = require('../fields/status.validator');
const validateTitle = require('../fields/title.validator');

const postValidator = [validateTitle, validateContent, validateStatus];

module.exports = postValidator;
