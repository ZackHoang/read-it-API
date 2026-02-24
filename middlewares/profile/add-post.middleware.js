const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const addPost = async (req, res, next) => {
  await prisma.post.create({
    data: {
      authorId: req.user.id,
      title: req.validatedFields.title,
      content: req.validatedFields.content,
      status: req.validatedFields.status,
    },
    omit: {
      authorId: true,
    },
  });
  res.json(sucessResponse(null));
};

module.exports = addPost;
