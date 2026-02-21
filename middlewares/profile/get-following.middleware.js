const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const getFollowing = async (req, res, next) => {
  const followings = await prisma.follow.findMany({
    where: {
      followerId: req.user.id,
    },
    select: {
      following: true,
    },
  });
  for (let i = 0; i < followings.length; i++) {
    followings[i] = followings[i].following;
    delete followings[i].email;
    delete followings[i].password;
  }
  res.json(sucessResponse({ followings }));
};

module.exports = getFollowing;
