const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const joinGroup = async (req, res, next) => {
  await prisma.member.create({
    data: {
      userId: req.user.id,
      groupId: req.validatedFields.group_id,
    },
  });
  res.json(sucessResponse(null));
};

module.exports = joinGroup;
