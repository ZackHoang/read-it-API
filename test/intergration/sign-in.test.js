const { describe, test, expect } = require('@jest/globals');
const request = require('supertest');
const app = require('../../app');
const failResponse = require('../../utils/fail-response');
const sucessResponse = require('../../utils/sucess-response');
const prisma = require('../../prisma/prisma');

describe('POST /sign-in', () => {
  test('does not accept any empty field', async () => {
    const response = await request(app).post('/sign-in').send({
      email: ' ',
      username: ' ',
      password: ' ',
      confirm_password: ' ',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        email: 'e-mail is not valid',
        username: 'username must be between 4 to 32 characters long',
        password: [
          'password must contain at least 1 digit',
          'password must contain at least 1 uppercase character',
          'password must contain at least 1 lowercase character',
          'password must contain at least 1 special symbol',
          'password must contain at least 8 characters',
        ],
      })
    );
  });

  test('sucessfully sign in', async () => {
    const response = await request(app).post('/sign-in').send({
      email: 'markdoe@mail.com',
      username: 'MarkDoe',
      password: 'Abc12345!',
      confirm_password: 'Abc12345!',
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
  });

  test('e-mail must be unique', async () => {
    const response = await request(app).post('/sign-in').send({
      email: 'markdoe@mail.com',
      username: 'MarkDoe',
      password: 'Abc12345!',
      confirm_password: 'Abc12345!',
    });
    expect(response.status).toBe(409);
    expect(response.body).toStrictEqual({
      status: 'error',
      message: 'E-mail is taken',
    });
  });
});

afterAll(async () => {
  await prisma.$disconnect();
});
