require('dotenv').config();

module.exports = {
  nodeEnv: process.env.NODE_ENV,
  port: parseInt(process.env.PORT) || 3000,
  databaseURL: process.env.DATABASE_URL,
  testDatabaseURL: process.env.TEST_DATABASE_URL,
  secret: process.env.SECRET,
};
