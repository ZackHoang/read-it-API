const { test, expect } = require('@jest/globals');
const failResponse = require('../../utils/fail-response');

test('returns a fail response', () => {
  const data = {
    email: 'not valid',
    username: 'not valid',
  };
  expect(failResponse(data)).toStrictEqual({
    status: 'fail',
    data: {
      email: 'not valid',
      username: 'not valid',
    },
  });
});
