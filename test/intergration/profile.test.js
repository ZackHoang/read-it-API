const {
  describe,
  test,
  expect,
  afterAll,
  beforeAll,
} = require('@jest/globals');
const request = require('supertest');
const prisma = require('../../prisma/prisma');
const bcrypt = require('bcryptjs');
const app = require('../../app');
const sucessResponse = require('../../utils/sucess-response');
const failResponse = require('../../utils/fail-response');

let janeDoe;
let johnDoe;
const agent = request.agent(app);

beforeAll(async () => {
  janeDoe = await prisma.user.create({
    data: {
      username: 'JaneDoe',
      email: 'janedoe@mail.com',
      password: await bcrypt.hash('Abc12345!', 10),
      profile: {
        create: {
          photo: 'https://api.dicebear.com/9.x/thumbs/svg?seed=JaneDoe',
        },
      },
    },
  });
  johnDoe = await prisma.user.findUnique({
    where: {
      email: 'johndoe@mail.com',
    },
  });
});

describe('GET /profile', () => {
  test('get user\s profile', async () => {
    await agent
      .post('/auth/local')
      .send({ email: 'johndoe@mail.com', password: 'Abc12345!' });
    const response = await agent.get('/profile');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        bio: null,
        email: johnDoe.email,
        photo: 'https://api.dicebear.com/9.x/thumbs/svg?seed=JohnDoe',
        username: johnDoe.username,
      })
    );
  });
});

describe('PUT /profile/bio', () => {
  test('user\s bio must not be empty', async () => {
    const response = await agent.put('/profile/bio').send({
      bio: '',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        bio: 'Bio cannot be empty',
      })
    );
  });
  test('successfully add bio', async () => {
    const response = await agent.put('/profile/bio').send({
      bio: 'I wanna be the very best',
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
    const bioResult = await agent.get('/profile');
    expect(bioResult.status).toBe(200);
    expect(bioResult.body.data.bio).toBe('I wanna be the very best');
  });
});

describe('POST /profile/followings', () => {
  test('user must provide the right ID', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: 'something',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        user_id: 'User ID is invalid',
      })
    );
  });
  test('successfully follow a user', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: janeDoe.id,
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
  });
  test('cannot follow the same user twice', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: janeDoe.id,
    });
    expect(response.status).toBe(409);
    expect(response.body).toStrictEqual({
      status: 'error',
      message: 'You have already followed this user',
    });
  });
});

describe('GET /profile/followers', () => {
  test('user being followed can see a new follower', async () => {
    await agent.get('/log-out');
    await agent.post('/auth/local').send({
      email: 'janedoe@mail.com',
      password: 'Abc12345!',
    });
    const response = await agent.get('/profile/followers');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        followers: [
          {
            id: johnDoe.id,
            username: johnDoe.username,
          },
        ],
      })
    );
  });
});

describe('GET /profile/followings', () => {
  test('get the users that current user are following', async () => {
    await agent.get('/log-out');
    await agent.post('/auth/local').send({
      email: 'johndoe@mail.com',
      password: 'Abc12345!',
    });
    const response = await agent.get('/profile/followings');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        followings: [
          {
            id: janeDoe.id,
            username: janeDoe.username,
          },
        ],
      })
    );
  });
});

describe('DELETE /profile/followers', () => {
  test('user must provide the right ID', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: 'something',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        user_id: 'User ID is invalid',
      })
    );
  });
  test('user being followed can remove a follower', async () => {
    await agent.get('/log-out');
    await agent.post('/auth/local').send({
      email: 'janedoe@mail.com',
      password: 'Abc12345!',
    });
    const response = await agent.delete('/profile/followers').send({
      user_id: johnDoe.id,
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
  });
  test('user being followed does not see the follower they removed', async () => {
    const response = await agent.get('/profile/followers');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        followers: [],
      })
    );
  });
  test('user cannot remove a follower that never followed them', async () => {});
});

describe('DELETE /profile/followings', () => {
  test('user must provide the right ID', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: 'something',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        user_id: 'User ID is invalid',
      })
    );
  });
  test('user can unfollow someone they followed previously', async () => {
    await agent.get('/log-out');
    await agent.post('/auth/local').send({
      email: 'johndoe@mail.com',
      password: 'Abc12345!',
    });
    await agent.post('/profile/followings').send({
      user_id: janeDoe.id,
    });
    const response = await agent.delete('/profile/followings').send({
      user_id: janeDoe.id,
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
  });
  test('user\s following list does not include the user they unfollowed', async () => {
    const response = await agent.get('/profile/followings');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        followings: [],
      })
    );
  });
});

afterAll(async () => {
  await prisma.$disconnect();
});
