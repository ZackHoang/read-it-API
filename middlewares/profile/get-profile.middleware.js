const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const getProfile = async (req, res, next) => {
  const profile = await prisma.profile.findUnique({
    where: {
      userId: req.user.id,
    },
    omit: {
      userId: true,
      id: true,
    },
    include: {
      user: {
        omit: {
          id: true,
          password: true,
        },
      },
    },
  });
  profile.username = profile.user.username;
  profile.email = profile.user.email;
  delete profile.user;
  res.json(sucessResponse(profile));
};

module.exports = getProfile;
