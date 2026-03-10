const {
  describe,
  test,
  expect,
  afterAll,
  beforeAll,
} = require('@jest/globals');
const prisma = require('../../prisma/prisma');
const request = require('supertest');
const app = require('../../app');
const failResponse = require('../../utils/fail-response');
const sucessResponse = require('../../utils/sucess-response');

const agent = request.agent(app);
let cookingGroup;

beforeAll(async () => {
  await agent.post('/auth/local').send({
    email: 'johndoe@mail.com',
    password: 'Abc12345!',
  });
  const johnDoe = await prisma.user.findUnique({
    where: {
      email: 'johndoe@mail.com',
    },
  });
  cookingGroup = await prisma.group.create({
    data: {
      name: 'cooking',
      bio: 'just cook',
      photo: `https://api.dicebear.com/9.x/identicon/svg?seed=cooking`,
      members: {
        create: {
          userId: johnDoe.id,
          role: 'MODERATOR',
        },
      },
    },
  });
});

describe('POST /groups', () => {
  test('group ID must be valid', async () => {
    const response = await agent.post('/groups').send({
      group_id: '',
    });
    expect(response.status).toBe(400);
    expect(failResponse({ group_id: 'ID is invalid' }));
  });
});

describe('POST /groups/new', () => {
  test('group must have a name and a bio', async () => {
    const response = await agent.post('/groups/new').send({
      name: ' ',
      bio: ' ',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        name: ['Name must be between 3 and 21 characters'],
        bio: 'Bio cannot be empty',
      })
    );
  });
  test('group\s name must only contain alphanumeric and/or underscores', async () => {
    const response = await agent.post('/groups/new').send({
      name: 'Abc!',
      bio: 'something',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        name: ['Name can only contains characters, numbers and underscores'],
      })
    );
  });
  test("group's name must not exceed characters limit", async () => {
    const response = await agent.post('/groups/new').send({
      name: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed malesuada erat non tellus consectetur sodales. Donec volutpat convallis accumsan. In.`,
      bio: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec leo magna, mattis ac eros nec, auctor dictum orci. Suspendisse potenti. Nulla laoreet non massa tristique accumsan. Sed tristique risus a aliquam elementum. Duis efficitur erat sed nisi porta, in convallis metus eleifend. Integer lectus neque, finibus quis nisi ut, congue pharetra leo. Donec vitae velit vel velit consectetur lacinia. In finibus justo risus, a auctor dolor vehicula sed. Morbi quis.`,
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        name: [
          'Name must be between 3 and 21 characters',
          'Name can only contains characters, numbers and underscores',
        ],
        bio: 'Bio must not exceed 200 characters',
      })
    );
  });
  test('successfully creates a group', async () => {
    const response = await agent.post('/groups/new').send({
      name: 'gaming',
      bio: "it's a gaming group",
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
  });
});

afterAll(async () => {
  prisma.$disconnect();
});
