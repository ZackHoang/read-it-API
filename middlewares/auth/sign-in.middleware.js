const prisma = require('../../prisma/prisma');
const bcrypt = require('bcryptjs');
const sucessResponse = require('../../utils/sucess-response');
const genereateAvatarURI = require('../../services/avatar');

const addUser = async (req, res) => {
  await prisma.user.create({
    data: {
      email: req.validatedFields.email,
      username: req.validatedFields.username,
      password: await bcrypt.hash(req.validatedFields.password, 10),
      profile: {
        create: {
          photo: genereateAvatarURI(req.validatedFields.username),
        },
      },
    },
  });
  res.json(sucessResponse(null));
};

module.exports = addUser;
