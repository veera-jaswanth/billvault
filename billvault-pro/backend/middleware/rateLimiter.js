const rateLimit = require('express-rate-limit');

// Rate limiter for API endpoints
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // limit each deviceId to 200 requests per windowMs
  message: {
    error: 'Too many requests from this device, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    // Use deviceId from body, query, or headers
    return req.body.deviceId || req.query.deviceId || req.headers['x-device-id'] || req.ip;
  }
});

module.exports = apiLimiter;