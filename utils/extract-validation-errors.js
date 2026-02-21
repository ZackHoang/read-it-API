const extractErrors = (arr) => {
  const errors = {};
  const passwordErrors = [];
  for (const field of arr) {
    if (field.path === 'password') {
      passwordErrors.push(field.msg);
    }
    errors[field.path] = field.msg;
  }
  if (passwordErrors.length > 0) {
    errors.password = passwordErrors;
  }
  return errors;
};

module.exports = extractErrors;
