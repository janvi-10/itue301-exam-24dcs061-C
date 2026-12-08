exports.notFound = (req, res) => res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
exports.errorHandler = (err, req, res, next) => {
  if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: 'Validation failed', errors: Object.values(err.errors).map((e) => e.message) });
  if (err.code === 11000) return res.status(409).json({ success: false, message: `${Object.keys(err.keyPattern || {})[0] || 'value'} already exists` });
  if (err.name === 'CastError') return res.status(400).json({ success: false, message: `Invalid ${err.path}: ${err.value}` });
  console.error(err.message);
  res.status(500).json({ success: false, message: 'Something went wrong on our side' });
};
