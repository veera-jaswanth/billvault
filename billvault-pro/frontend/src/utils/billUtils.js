// Bill utility functions

export const formatCurrency = (amount, currency = '₹') => {
  return `${currency}${amount.toFixed(2)}`;
};

export const calculateDaysUntilExpiry = (returnDeadline) => {
  if (!returnDeadline) return null;
  const now = new Date();
  const deadline = new Date(returnDeadline);
  const diffTime = deadline - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const getBillStatus = (returnDeadline, returned) => {
  if (returned) return 'returned';
  if (!returnDeadline) return 'valid';

  const daysLeft = calculateDaysUntilExpiry(returnDeadline);
  if (daysLeft < 0) return 'expired';
  if (daysLeft <= 3) return 'urgent';
  if (daysLeft <= 7) return 'warning';
  return 'valid';
};

export const getBillStatusColor = (status) => {
  switch (status) {
    case 'expired': return '#f83600';
    case 'urgent': return '#f9d423';
    case 'warning': return '#fa709a';
    case 'returned': return '#4facfe';
    default: return '#00f2fe';
  }
};

export const extractBillFromText = (text) => {
  const patterns = {
    merchant: /from\s+([A-Z][A-Za-z\s&]+)/i,
    amount: /₹|Rs\.?\s*([0-9,]+(?:\.[0-9]{2})?)/,
    orderId: /order\s+(?:id|#):?\s*([A-Z0-9-]+)/i,
    return: /return within\s+(\d+)\s+days/i,
    delivery: /delivery (?:by|on):?\s*([\d\/\-]+)/i
  };

  const result = {};

  Object.entries(patterns).forEach(([key, pattern]) => {
    const match = text.match(pattern);
    if (match) {
      if (key === 'amount') {
        result[key] = parseFloat(match[1].replace(/,/g, ''));
      } else if (key === 'return') {
        const days = parseInt(match[1]);
        const deadline = new Date();
        deadline.setDate(deadline.getDate() + days);
        result.returnDeadline = deadline;
      } else {
        result[key] = match[1].trim();
      }
    }
  });

  return result;
};

export const compressImage = (file, maxWidth = 800, quality = 0.8) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
      canvas.width = img.width * ratio;
      canvas.height = img.height * ratio;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(resolve, 'image/jpeg', quality);
    };

    img.src = URL.createObjectURL(file);
  });
};

export const getCategoryFromMerchant = (merchant) => {
  const categories = {
    'Food': ['restaurant', 'cafe', 'food', 'pizza', 'burger', 'swiggy', 'zomato'],
    'Fashion': ['fashion', 'clothing', 'shirt', 'jeans', 'dress', 'myntra', 'flipkart fashion'],
    'Electronics': ['electronics', 'phone', 'laptop', 'tv', 'amazon', 'flipkart'],
    'Groceries': ['grocery', 'supermarket', 'bigbasket', 'dmart'],
    'Health': ['pharmacy', 'medical', 'health', 'medicine'],
    'Entertainment': ['movie', 'cinema', 'bookmyshow', 'netflix']
  };

  const lowerMerchant = merchant.toLowerCase();
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => lowerMerchant.includes(keyword))) {
      return category;
    }
  }

  return 'Other';
};