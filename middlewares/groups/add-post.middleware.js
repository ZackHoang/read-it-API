const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const addPost = async (req, res, next) => {
  await prisma.post.create({
    data: {
      title: req.validatedFields.title,
      content: req.validatedFields.content,
      groupId: req.validatedFields.group_id,
      authorId: req.user.id,
    },
  });
  res.json(sucessResponse(null));
};

module.exports = addPost;
