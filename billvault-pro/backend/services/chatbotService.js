const Bill = require('../models/Bill');

// Mock chatbot service
const processQuery = async (deviceId, message) => {
  const lowerMessage = message.toLowerCase();

  // Simple keyword-based responses
  if (lowerMessage.includes('spend') && lowerMessage.includes('month')) {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const bills = await Bill.find({
      deviceId,
      purchaseDate: { $gte: startOfMonth }
    });

    const total = bills.reduce((sum, bill) => sum + bill.amount, 0);

    return {
      response: `You've spent ₹${total.toFixed(2)} this month on ${bills.length} bills.`,
      suggestions: ['Show category breakdown', 'Top merchants', 'Budget status']
    };
  }

  if (lowerMessage.includes('amazon') || lowerMessage.includes('merchant')) {
    const merchant = lowerMessage.includes('amazon') ? 'Amazon' : lowerMessage.split(' ').find(word => word.length > 2);
    const bills = await Bill.find({
      deviceId,
      merchantName: new RegExp(merchant, 'i')
    });

    const total = bills.reduce((sum, bill) => sum + bill.amount, 0);

    return {
      response: `You've spent ₹${total.toFixed(2)} at ${merchant || 'that merchant'} on ${bills.length} bills.`,
      suggestions: ['Show all bills', 'Export data', 'Set budget']
    };
  }

  if (lowerMessage.includes('biggest') || lowerMessage.includes('largest')) {
    const bill = await Bill.findOne({ deviceId }).sort({ amount: -1 });

    if (bill) {
      return {
        response: `Your biggest bill was ₹${bill.amount} at ${bill.merchantName} on ${bill.purchaseDate.toDateString()}.`,
        suggestions: ['Show bill details', 'Similar purchases', 'Category analysis']
      };
    }
  }

  // Default response
  return {
    response: "I'm here to help you track your bills! Try asking about your spending, merchants, or bills.",
    suggestions: ['How much did I spend this month?', 'Show Amazon bills', 'What\'s my biggest expense?']
  };
};

module.exports = {
  processQuery
};