const passport = require('passport');
const prisma = require('../../prisma/prisma');
const LocalStrategy = require('passport-local').Strategy;

passport.use(
  new LocalStrategy(
    { usernameField: 'email' },
    async (email, password, done) => {
      try {
        const user = await prisma.user.findUnique({
          where: {
            email: email,
          },
        });
      } catch (e) {
        return done(e);
      }
    }
  )
);
