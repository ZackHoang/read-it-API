const app = require('./app');
const envConfig = require('./config/env.config');

app.listen(envConfig.port, () => {
  console.log(`Running at ${envConfig.port}`);
});
