const prisma = require('../prisma/prisma');

async function prune() {
  await prisma.profile.deleteMany({});
  await prisma.post.deleteMany({});
  await prisma.follow.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.session.deleteMany({});
  await prisma.$disconnect();
}

module.exports = prune;
