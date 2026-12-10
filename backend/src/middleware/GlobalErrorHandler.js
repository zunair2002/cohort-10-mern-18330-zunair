const logger = require('../config/logger');
const GlobalError = require('../utils/GlobalError');

module.exports = (err, req, res, next) => {
let statusCode = err.statusCode || 500;
let message = 'Internal Server Error';
 if (err instanceof GlobalError && err.statusCode >= 400 && err.statusCode < 500) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON body.';
  } else if (err.type === 'entity.too.large') {
    statusCode = 413;
    message = 'Request body is too large.';
  }

  logger.error(
    {
      requestId: req.id,
      method: req.method,
      path: req.path,
      statusCode,
      errorType: err.name || err.type || err.code || 'Error',
    },
    'Request failed'
  );

res.status(statusCode).json({sucess: false, message});
}
