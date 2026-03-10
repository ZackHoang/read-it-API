const extractErrors = (arr) => {
  const errors = {};
  const passwordErrors = [];
  const groupNameErrors = [];
  for (const field of arr) {
    if (field.path === 'password') {
      passwordErrors.push(field.msg);
    }
    if (field.path === 'name') {
      groupNameErrors.push(field.msg);
    }
    errors[field.path] = field.msg;
  }
  if (passwordErrors.length > 0) {
    errors.password = passwordErrors;
  }
  if (groupNameErrors.length > 0) {
    errors.name = groupNameErrors;
  }
  return errors;
};

module.exports = extractErrors;
