const passport = require('passport');
const FailResponse = require('../utils/fail-response');
const SucessResponse = require('../utils/sucess-response');
const bcrypt = require('bcryptjs');
const prisma = require('../prisma/prisma');
const LocalStrategy = require('passport-local').Strategy;

passport.use(
  'local',
  new LocalStrategy(
    { usernameField: 'email' },
    async (email, password, done) => {
      try {
        const user = await prisma.user.findUnique({
          where: {
            email: email,
          },
        });

        if (!user) {
          return done(null, false, {
            message: 'Incorrect username and/or password',
          });
        }

        if (!(await bcrypt.compare(password, user.password))) {
          return done(null, false, {
            message: 'Incorrect username and/or password',
          });
        }
      } catch (e) {
        return done(e);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: id,
      },
    });
    done(null, user);
  } catch (e) {
    done(e);
  }
});

const logIn = (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(400).json(new FailResponse(info));
    }
    req.login(user, (err) => {
      if (err) {
        throw err;
      }
      return res.json(new SucessResponse(null));
    });
  })(req, res, next);
};

module.exports = logIn;
