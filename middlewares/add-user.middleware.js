const prisma = require('../prisma/prisma');
const bcrypt = require('bcryptjs');
const SucessResponse = require('../utils/sucess-response');
const ErrorResponse = require('../utils/error-response');
const { Prisma } = require('../generated/prisma');

const addUser = async (req, res) => {
  await prisma.user.create({
    data: {
      email: req.validatedFields.email,
      username: req.validatedFields.username,
      password: await bcrypt.hash(req.validatedFields.password, 10),
    },
  });
  res.json(new SucessResponse(null));
};

module.exports = addUser;
