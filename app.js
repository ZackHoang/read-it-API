const express = require('express');
const app = express();
const cors = require('cors');
const corsConfig = require('./config/cors.config');
const session = require('express-session');
const sessionConfig = require('./config/session.config');
const passport = require('passport');
const logger = require('./middlewares/logger.middleware');
const errorHandler = require('./middlewares/error.middleware');
const signInRoute = require('./routes/sign-in.route');
const ErrorResponse = require('./utils/error-response');
const authRouter = require('./routes/auth.route');
const errorResponse = require('./utils/error-response');

app.use(cors(corsConfig));
app.use(session(sessionConfig));
app.use(passport.session());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/sign-in', signInRoute);
app.use('/auth', authRouter);
app.use('/{*splat}', (req, res, next) => {
  throw errorResponse('Not Found');
});
app.use(logger);
app.use(errorHandler);

module.exports = app;
