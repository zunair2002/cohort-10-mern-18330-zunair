const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const GlobalError = require("../utils/GlobalError");
const pool = require("../config/db");
const {rateLimit } = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, 
  message: {
  success: false,
  message: "Too many requests please try again after 15 minutes",
  }
  
});

function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function token(user) {
  return jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
}

router.post('/register', limiter, async (req, res, next) => {
  try {
    const { username, password, email: rawEmail } = req.body || {};
    const email = normalizeEmail(rawEmail);
    if (!username || !email || typeof password !== 'string' || !password) {
      return next(new GlobalError('enter required fields', 400));
    }
    if (password.length < 6) {
      return next(new GlobalError('password must be at least 6 characters', 400));
    }

    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) {
      return next(new GlobalError('email already exists', 400));
    }

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO users (name,email,password_hash) VALUES (?,?,?)',
      [username, email, hash]
    );
    const user = { id: result.insertId, name: username, email };
    res.status(201).json({
      status: 'success',
      message: 'user registered successfully',
      data: { user, token: token(user) },
    });
  } catch (error) {
    next(error);
  }
});

router.post('/login', limiter, async (req, res, next) => {
  try {
    const { password, email: rawEmail } = req.body || {};
    const email = normalizeEmail(rawEmail);
    if (!email || typeof password !== 'string' || !password) {
      return next(new GlobalError('Email and password are required', 400));
    }

    const [rows] = await pool.execute(
      'SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    const account = rows[0];
    if (!account || !(await bcrypt.compare(password, account.password_hash))) {
      return next(new GlobalError('Invalid email or password', 401));
    }

    const user = { id: account.id, name: account.name, email: account.email };
    res.json({ status: 'success', data: { user, token: token(user) } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
