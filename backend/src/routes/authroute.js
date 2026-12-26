
const router = require('express').Router()
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const { rateLimit } = require('express-rate-limit')

const GlobalError = require('../utils/GlobalError')
const pool = require('../config/db')
const env = require('../config/env')

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message: 'Too many requests please try again after 15 minutes'
  }
})

function normalizeEmail(email) {
  if (typeof email !== 'string') return ''
  return email.trim().toLowerCase()
}

function createToken(user) {
  return jwt.sign(
    { id: user.id },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  )
}

router.post('/register', limiter, async (req, res, next) => {
  try {
    const body = req.body || {}
    const username = body.username
    const email = normalizeEmail(body.email)
    const password = body.password

    if (!username || !email || typeof password !== 'string' || !password) {
      return next(new GlobalError('enter required fields', 400))
    }

    if (password.length < 6) {
      return next(new GlobalError('password must be at least 6 characters', 400))
    }

    if (Buffer.byteLength(password, 'utf8') > 72) {
      return next(new GlobalError('password must be 72 bytes or fewer', 400))
    }

    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    )

    if (existingUsers.length > 0) {
      return next(new GlobalError('email already exists', 400))
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      [username, email, hashedPassword]
    )

    const user = {
      id: result.insertId,
      name: username,
      email: email
    }

    res.status(201).json({
      status: 'success',
      message: 'user registered successfully',
      data: {
        user: user,
        token: createToken(user)
      }
    })
  } catch (error) {
    next(error)
  }
})

router.post('/login', limiter, async (req, res, next) => {
  try {
    const body = req.body || {}
    const email = normalizeEmail(body.email)
    const password = body.password

    if (!email || typeof password !== 'string' || !password) {
      return next(new GlobalError('Email and password are required', 400))
    }

    const [users] = await pool.execute(
      'SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1',
      [email]
    )

    const account = users[0]

    if (!account || !(await bcrypt.compare(password, account.password_hash))) {
      return next(new GlobalError('Invalid email or password', 401))
    }

    const user = {
      id: account.id,
      name: account.name,
      email: account.email
    }

    res.json({
      status: 'success',
      data: {
        user: user,
        token: createToken(user)
      }
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
