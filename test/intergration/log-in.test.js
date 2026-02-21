const { describe, test, expect, afterAll } = require('@jest/globals');
const request = require('supertest');
const app = require('../../app');
const errorResponse = require('../../utils/error-response');
const sucessResponse = require('../../utils/sucess-response');
const prisma = require('../../prisma/prisma');

describe('POST /auth/local', () => {
  test('unsucessful log in shows message of either wrong username and/or password', async () => {
    const response = await request(app).post('/auth/local').send({
      email: 'johndoe@mail',
      password: 'Abc123',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      errorResponse(400, 'Incorrect username and/or password')
    );
  });

  test('sucessfully log in', async () => {
    const response = await request(app).post('/auth/local').send({
      email: 'johndoe@mail.com',
      password: 'Abc12345!',
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
  });
});

afterAll(async () => {
  await prisma.$disconnect();
});
