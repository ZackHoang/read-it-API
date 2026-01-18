const express = require('express');
const app = express();
const cors = require('cors');
const corsConfig = require('./config/cors');
const session = require('express-session');
const sessionConfig = require('./config/session');
const passport = require('passport');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/error');

app.use(cors(corsConfig));
app.use(session(sessionConfig));
app.use(passport.session());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(logger);
app.use(errorHandler);

module.exports = app;
