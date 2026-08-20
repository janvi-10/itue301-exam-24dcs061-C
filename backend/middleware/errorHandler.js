// Task 3 - Global error-handling middleware.
// Must be registered LAST in server.js (after all routes).
// Returns a structured JSON response instead of leaking the raw stack trace.

function errorHandler(err, req, res, next) {
  console.error("Unhandled error:", err.message);

  const statusCode = err.statusCode && Number.isInteger(err.statusCode)
    ? err.statusCode
    : 500;

  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || "Internal Server Error",
      status: statusCode,
    },
  });
}

module.exports = errorHandler;
