const { Prisma } = require('../../generated/prisma');

const errorHandler = (err, req, res, next) => {
  // console.error(err);
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      err.statusCode = 409;
      if (err.message.includes('email')) {
        err.message = 'E-mail is taken';
      } else if (err.message.includes('followerId')) {
        err.message = 'You have already followed this user';
      }
    } else if (err.code === 'P2003') {
      err.statusCode = 404;
      err.message = 'Cannot find user';
    }
  }
  return res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message || 'Oops! Something went wrong! Try again later!',
  });
};

module.exports = errorHandler;
