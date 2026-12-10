require('dotenv').config();

if (!process.env.JWT_SECRET?.trim()) {
  throw new Error('JWT_SECRET is required');
}

const express = require('express');
const cors = require('cors');
const logger = require('./config/logger');
const pinohttp = require('pino-http');
const GlobalErrorHandler = require('./middleware/GlobalErrorHandler');
const GlobalError = require('./utils/GlobalError');
const authRoute = require('./routes/authroute');

const app = express();

app.use(cors({origin: process.env.FRONTEND_URL}));
app.use(express.json());
app.use(pinohttp({
  logger,
  serializers: {
    // Keep access logs deliberately small. Do not include query strings, headers, or bodies.
    req: (req) => ({
      id: req.id,
      method: req.method,
      path: (req.originalUrl || req.url || '/').split('?')[0],
    }),
  },
}));

app.get('/api/health',(req,res)=>{
    res.json({status:'OK'});
});

app.use('/api/auth', authRoute);

app.use('/api', (req, res, next) => {
  next(new GlobalError('API route not found', 404));
});
app.use(GlobalErrorHandler);



module.exports = app;
