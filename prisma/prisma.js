const env = require('../config/env.config.js');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('../generated/prisma/client.js');

const connectionString =
  env.nodeEnv === 'test' ? env.testDatabaseURL : env.databaseURL;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

module.exports = prisma;
