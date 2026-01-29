const { processQuery } = require('../services/chatbotService');

// Process chatbot query
const processChatQuery = async (req, res) => {
  try {
    const { deviceId, message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message required' });
    }

    const result = await processQuery(deviceId, message);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  processChatQuery
};