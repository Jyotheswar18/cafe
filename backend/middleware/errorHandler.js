// errorHandler.js - Centralized Express Error Handling Middleware
const errorHandler = (err, req, res, next) => {
  console.error('Unhandled Server Error Logged:', err.stack);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Internal Server Error';

  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map(val => val.message).join(', ');
  }

  // Handle MongoDB duplicate key
  if (err.code === 11000) {
    statusCode = 400;
    message = 'Duplicate key error: Entry already exists in database.';
  }

  // Handle CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Resource not found. Invalid field: ${err.path}`;
  }

  res.status(statusCode).json({
    success: false,
    message: message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
};

module.exports = errorHandler;
