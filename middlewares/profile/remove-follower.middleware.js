const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const removeFollower = async (req, res, next) => {
  await prisma.follow.delete({
    where: {
      followerId_followingId: {
        followerId: req.validatedFields.user_id,
        followingId: req.user.id,
      },
    },
  });
  res.json(sucessResponse(null));
};

module.exports = removeFollower;
