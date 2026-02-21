const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const followUser = async (req, res, next) => {
  await prisma.follow.create({
    data: {
      followerId: req.user.id,
      followingId: req.validatedFields.user_id,
    },
  });
  res.json(sucessResponse(null));
};

module.exports = followUser;
