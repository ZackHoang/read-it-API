const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const updateBio = async (req, res, next) => {
  await prisma.profile.update({
    where: {
      userId: req.user.id,
    },
    data: {
      bio: req.validatedFields.bio,
    },
  });
  res.json(sucessResponse(null));
};

module.exports = updateBio;
