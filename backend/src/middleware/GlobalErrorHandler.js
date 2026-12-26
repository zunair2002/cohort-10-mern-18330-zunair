
const logger = require('../config/logger')
const GlobalError = require('../utils/GlobalError')

module.exports = (err, req, res, next) => {
  let statusCode = 500
  let message = 'Internal Server Error'

  if (err instanceof GlobalError) {
    statusCode = err.statusCode
    message = err.message
  }

  else if (err.type === 'entity.parse.failed') {
    statusCode = 400
    message = 'Invalid JSON body.'
  }

  else if (err.type === 'entity.too.large') {
    statusCode = 413
    message = 'Request body is too large.'
  }

  logger.error(
    {
      requestId: req.id,
      method: req.method,
      path: req.path
    },
    'Request failed'
  )

  res.status(statusCode).json({
    success: false,
    message: message
  })
}
