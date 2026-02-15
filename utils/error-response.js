function errorResponse(statusCode, message) {
  return {
    statusCode: statusCode,
    status: 'error',
    message: message,
  };
}

module.exports = errorResponse;
