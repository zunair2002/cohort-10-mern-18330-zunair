const pino = require('pino');
const logger = pino({
    level: process.env.LOG_LEVEL || 'info',
    redact: {
        paths: [
            'req.headers.authorization',
            'req.headers.cookie',
            'res.headers["set-cookie"]',
            'req.body.password',
            'data.token',
            'password_hash',
        ],
        remove: true,
    },
    transport: 
    process.env.NODE_ENV !== 'production'
        ? {
            target: 'pino-pretty',  
            options: {
                colorize: true
            }
        }:undefined,
});

module.exports = logger;
