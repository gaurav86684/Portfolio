const { AppError } = require('./errors');

const sendSuccess = (res, body, message, statusCode = 200) => {
  return res.json({
    message: message,
    statusCode: statusCode,
    body,
    error: null,
  });
};

const sendError = (res, error) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal Server Error";

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error.name === "ValidationException") {
    statusCode = 400;
    message = error.message;
  } else if (error.name === "ConditionalCheckFailedException") {
    statusCode = 409;
    message = "Resource already exists or condition failed";
  } else if (error.name === "ResourceNotFoundException") {
    statusCode = 404;
    message = "Resource not found";
  }

  console.error("Error:", error);

  return res.status(statusCode).json({
    success: false,
    message,
    error: process.env.NODE_ENV === "development" ? error.stack : undefined,
    timestamp: new Date().toISOString(),
  });
};

module.exports = {
  sendError,
  sendSuccess,
};
