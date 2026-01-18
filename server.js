const app = require('./app');
const envConfig = require('./config/env');

app.listen(envConfig.port, () => {
  console.log(`Running at ${envConfig.port}`);
});
