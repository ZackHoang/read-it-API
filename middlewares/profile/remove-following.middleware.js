const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const removeFollowing = async (req, res, next) => {
  await prisma.follow.delete({
    where: {
      followerId_followingId: {
        followerId: req.user.id,
        followingId: req.validatedFields.user_id,
      },
    },
  });
  res.json(sucessResponse(null));
};

module.exports = removeFollowing;
