/**
 * Error Handler Middleware
 * Global error handling middleware for the Express application
 */

const errorHandler = (err, req, res, next) => {
  console.error('Error occurred:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  })

  // Default error response
  let statusCode = 500
  let message = 'Internal Server Error'
  let details = null

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400
    message = 'Validation Error'
    details = err.message
  } else if (err.name === 'CastError') {
    statusCode = 400
    message = 'Invalid ID format'
  } else if (err.code === 11000) { // MongoDB duplicate key error
    statusCode = 409
    message = 'Duplicate entry'
    details = 'A record with this information already exists'
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401
    message = 'Invalid token'
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401
    message = 'Token expired'
  } else if (err.statusCode) {
    statusCode = err.statusCode
    message = err.message
  }

  // Don't expose error stack in production
  const response = {
    error: message,
    ...(details && { details }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  }

  res.status(statusCode).json(response)
}

export default errorHandler