const envConfig = require('./env.config');

module.exports = {
  origin: envConfig.nodeEnv === 'development' ? '*' : envConfig.origin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
};
