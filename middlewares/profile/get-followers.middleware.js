const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const getFollowers = async (req, res, next) => {
  const followers = await prisma.follow.findMany({
    where: {
      followingId: req.user.id,
    },
    select: {
      follower: true,
    },
  });
  for (let i = 0; i < followers.length; i++) {
    followers[i] = followers[i].follower;
    delete followers[i].password;
    delete followers[i].email;
  }
  res.json(sucessResponse({ followers }));
};

module.exports = getFollowers;
