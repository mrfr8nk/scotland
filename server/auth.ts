import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { Express, RequestHandler } from "express";
import session from "express-session";
import { storage } from "./storage";
import { IUser } from "@shared/schema";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
const ADMIN_CREDENTIALS = process.env.ADMIN1?.split(',') || [];

export interface AuthenticatedRequest extends Express.Request {
  user?: IUser;
}

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  return session({
    secret: process.env.SESSION_SECRET || 'your-session-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: sessionTtl,
    },
  });
}

export async function setupAuth(app: Express) {
  app.use(getSession());
  app.use(passport.initialize());
  app.use(passport.session());

  // Google OAuth Strategy
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(new GoogleStrategy({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback"
    }, async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        if (!email) {
          return done(new Error("No email found in Google profile"), null);
        }

        let user = await storage.getUserByGoogleId(profile.id);
        
        if (!user) {
          user = await storage.getUserByEmail(email);
          if (user) {
            // Link Google account to existing user
            user = await storage.updateUser(user._id, { googleId: profile.id });
          } else {
            // Create new user
            const isAdmin = ADMIN_CREDENTIALS.includes(email);
            user = await storage.createUser({
              email,
              firstName: profile.name?.givenName,
              lastName: profile.name?.familyName,
              profileImageUrl: profile.photos?.[0]?.value,
              googleId: profile.id,
              isAdmin,
              subscriptionStatus: isAdmin ? 'premium' : 'guest',
            });
          }
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }));
  }

  // Local Strategy for Admin Login
  passport.use(new LocalStrategy({
    usernameField: 'email',
    passwordField: 'password'
  }, async (email, password, done) => {
    try {
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return done(null, false, { message: 'User not found' });
      }

      // Check if this is an admin user
      const isAdminEmail = ADMIN_CREDENTIALS.includes(email);
      if (!isAdminEmail) {
        return done(null, false, { message: 'Not authorized' });
      }

      // For admin users, check password or create if doesn't exist
      if (!user.password && isAdminEmail) {
        // First time admin login - set password
        const hashedPassword = await bcrypt.hash(password, 10);
        const updatedUser = await storage.updateUser(user._id, { 
          password: hashedPassword,
          isAdmin: true,
          subscriptionStatus: 'premium'
        });
        return done(null, updatedUser);
      }

      // Verify password
      if (user.password && await bcrypt.compare(password, user.password)) {
        return done(null, user);
      }

      return done(null, false, { message: 'Invalid password' });
    } catch (error) {
      return done(error, null);
    }
  }));

  passport.serializeUser((user: any, done) => {
    done(null, user._id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  });

  // Auth routes
  app.get('/api/auth/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
  );

  app.get('/api/auth/google/callback',
    passport.authenticate('google', { failureRedirect: '/login' }),
    (req, res) => {
      res.redirect('/');
    }
  );

  app.post('/api/auth/login',
    passport.authenticate('local', { failureRedirect: '/login' }),
    (req, res) => {
      res.json({ success: true, user: req.user });
    }
  );

  app.post('/api/auth/register', async (req, res) => {
    try {
      const { email, password, firstName, lastName } = req.body;
      
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const isAdmin = ADMIN_CREDENTIALS.includes(email);
      
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        firstName,
        lastName,
        isAdmin,
        subscriptionStatus: isAdmin ? 'premium' : 'guest',
      });

      req.logIn(user, (err) => {
        if (err) {
          return res.status(500).json({ message: 'Login failed' });
        }
        res.json({ success: true, user });
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ message: 'Registration failed' });
    }
  });

  app.post('/api/auth/logout', (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ message: 'Logout failed' });
      }
      res.json({ success: true });
    });
  });

  app.get('/api/auth/user', (req, res) => {
    if (req.isAuthenticated() && req.user) {
      res.json(req.user);
    } else {
      res.status(401).json({ message: 'Not authenticated' });
    }
  });
}

export const requireAuth: RequestHandler = (req, res, next) => {
  if (req.isAuthenticated() && req.user) {
    next();
  } else {
    res.status(401).json({ message: 'Authentication required' });
  }
};

export const requireAdmin: RequestHandler = (req, res, next) => {
  if (req.isAuthenticated() && req.user && (req.user as IUser).isAdmin) {
    next();
  } else {
    res.status(403).json({ message: 'Admin access required' });
  }
};

export const generateToken = (user: IUser): string => {
  return jwt.sign(
    { userId: user._id, email: user.email, isAdmin: user.isAdmin },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const verifyToken = (token: string): any => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};