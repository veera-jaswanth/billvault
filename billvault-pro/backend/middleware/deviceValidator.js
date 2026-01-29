const validateDeviceId = (req, res, next) => {
  const deviceId = req.body.deviceId || req.query.deviceId || req.headers['x-device-id'];

  if (!deviceId) {
    return res.status(400).json({ error: 'Device ID required' });
  }

  // UUID v4 format validation
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  if (!uuidRegex.test(deviceId)) {
    return res.status(400).json({ error: 'Invalid device ID format' });
  }

  req.deviceId = deviceId;
  next();
};

module.exports = validateDeviceId;