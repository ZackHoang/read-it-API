const prisma = require('../prisma/prisma');
const bcrypt = require('bcryptjs');

async function seed() {
  console.log('seeding...');
  await prisma.user.create({
    data: {
      username: 'JohnDoe',
      email: 'johndoe@mail.com',
      password: await bcrypt.hash('Abc12345!', 10),
      profile: {
        create: {
          photo: `https://api.dicebear.com/9.x/thumbs/svg?seed=JohnDoe`,
        },
      },
    },
  });
  await prisma.$disconnect();
  console.log('seed finished');
}

module.exports = seed;
