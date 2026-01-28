class ErrorResponse extends Error {
  constructor(
    statusCode = 500,
    message = 'Oops! Something went wrong! Try again later.'
  ) {
    super(message);
    this.status = 'error';
    this.statusCode = statusCode;
    this.message = message;
  }
}

module.exports = ErrorResponse;
