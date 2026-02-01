const passport = require('passport');
const bcrypt = require('bcryptjs');
const prisma = require('../../prisma/prisma');
const LocalStrategy = require('passport-local').Strategy;

const localStrategy = passport.use(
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
        return done(null, user);
      } catch (e) {
        return done(e);
      }
    }
  )
);

const serialize = passport.serializeUser((user, done) => {
  done(null, user.id);
});

const deserialize = passport.deserializeUser(async (id, done) => {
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

module.exports = { localStrategy, serialize, deserialize };
