const { PrismaSessionStore } = require('@quixo3/prisma-session-store');
const envConfig = require('./env.config');
const prisma = require('../prisma/prisma');

const REMOVE_EXPIRED_SESSION_INTERVAL_MS = 60 * 1000;

module.exports = {
  secret: envConfig.secret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 3600,
    sameSite: false,
    httpOnly: envConfig.nodeEnv === 'development' ? false : true,
  },
  name: 'read-it',
  store: new PrismaSessionStore(prisma, {
    checkPeriod:
      envConfig.nodeEnv === 'development'
        ? REMOVE_EXPIRED_SESSION_INTERVAL_MS
        : 0, //ms
    dbRecordIdIsSessionId: true,
    dbRecordIdFunction: undefined,
  }),
};
