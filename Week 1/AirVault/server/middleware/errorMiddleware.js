export function notFound(req, res, _next) {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(error, _req, res, _next) {
  if (error.name === 'ValidationError') {
    const details = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({ message: details[0] || 'Validation failed', details });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: 'An account with this email already exists' });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid resource identifier' });
  }

  if (error.message && error.message.startsWith('CORS policy')) {
    return res.status(403).json({ message: error.message });
  }

  const statusCode = error.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
  const message = statusCode === 500 ? 'Internal server error' : error.message;

  if (statusCode === 500) {
    console.error('Unhandled server error:', error);
  }

  return res.status(statusCode).json({ message });
}
