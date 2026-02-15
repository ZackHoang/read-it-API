const { Prisma } = require('../../generated/prisma');

const errorHandler = (err, req, res, next) => {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    err.statusCode = 409;
    err.message = 'email is taken';
  }
  return res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message || 'Oops! Something went wrong! Try again later!',
  });
};

module.exports = errorHandler;
