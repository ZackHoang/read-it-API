const { test, expect } = require('@jest/globals');
const sucessResponse = require('../../utils/sucess-response');

test('returns a success response', () => {
  const data = {
    name: 'John',
    age: 30,
  };
  expect(sucessResponse(data)).toStrictEqual({
    status: 'success',
    data: {
      name: 'John',
      age: 30,
    },
  });
});
