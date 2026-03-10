const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const addGroup = async (req, res, next) => {
  await prisma.group.create({
    data: {
      name: req.validatedFields.name,
      bio: req.validatedFields.bio,
      photo: `https://api.dicebear.com/9.x/identicon/svg?seed=${req.validatedFields.name}`,
      members: {
        create: {
          userId: req.user.id,
          role: 'MODERATOR',
        },
      },
    },
  });
  res.json(sucessResponse(null));
};

module.exports = addGroup;
