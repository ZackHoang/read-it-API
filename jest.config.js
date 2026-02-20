/** @type {import('jest').Config} */
const config = {
  verbose: true,
  globalSetup: './setup/seeds.js',
  globalTeardown: './setup/prune.js',
};

module.exports = config;
