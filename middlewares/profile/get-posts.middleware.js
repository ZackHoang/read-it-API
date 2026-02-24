const prisma = require('../../prisma/prisma');
const sucessResponse = require('../../utils/sucess-response');

const getPosts = async (req, res, next) => {
  const posts = await prisma.post.findMany({
    where: {
      authorId: req.user.id,
    },
    omit: {
      authorId: true,
    },
  });
  res.json(sucessResponse({ posts }));
};

module.exports = getPosts;
