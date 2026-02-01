function errorResponse(message) {
  return {
    status: 'error',
    message: message,
  };
}

module.exports = errorResponse;
