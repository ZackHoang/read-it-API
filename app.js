const express = require('express');
const app = express();
const cors = require('cors');
const corsConfig = require('./config/cors.config');
const session = require('express-session');
const sessionConfig = require('./config/session.config');
const passport = require('passport');
const errorHandler = require('./middlewares/utils/error.middleware');
const signInRoute = require('./routes/sign-in.route');
const authRouter = require('./routes/auth.route');
const errorResponse = require('./utils/error-response');
const profileRouter = require('./routes/profile.route');
const logOutRouter = require('./routes/log-out.route');
const groupsRouter = require('./routes/groups.route');

app.use(cors(corsConfig));
app.use(session(sessionConfig));
app.use(passport.session());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/sign-in', signInRoute);
app.use('/auth', authRouter);
app.use('/profile', profileRouter);
app.use('/groups', groupsRouter);
app.use('/log-out', logOutRouter);
app.use('/{*splat}', (req, res, next) => {
  throw errorResponse(404, 'Not found');
});
app.use(errorHandler);

module.exports = app;
