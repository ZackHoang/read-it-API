const { test, expect } = require('@jest/globals');
const errorResponse = require('../../utils/error-response');

test('returns an error response', () => {
  const message = 'Internal server error';
  const statusCode = 500;
  expect(errorResponse(statusCode, message)).toStrictEqual({
    statusCode: 500,
    status: 'error',
    message: 'Internal server error',
  });
});
