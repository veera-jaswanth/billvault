// Convert image to base64
export const imageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Extract data from bill text using regex
export const extractBillData = (text) => {
  const merchantRegex = /from\s+([A-Z][A-Za-z\s&]+)/i;
  const amountRegex = /[₹Rs\.?\s*]*([0-9,]+(?:\.[0-9]{2})?)/;
  const orderIdRegex = /order\s+id:?\s*([A-Z0-9-]+)/i;
  const returnRegex = /return within\s+(\d+)\s+days/i;

  const merchantMatch = text.match(merchantRegex);
  const amountMatch = text.match(amountRegex);
  const orderIdMatch = text.match(orderIdRegex);
  const returnMatch = text.match(returnRegex);

  return {
    merchantName: merchantMatch ? merchantMatch[1].trim() : '',
    amount: amountMatch ? amountMatch[1].replace(/,/g, '') : '',
    orderId: orderIdMatch ? orderIdMatch[1] : '',
    returnDays: returnMatch ? parseInt(returnMatch[1]) : null,
  };
};

// Format date for display
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

// Format datetime for display
export const formatDateTime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${day}/${month}/${year} ${hours}:${minutes}`;
};

// Calculate days until deadline
export const daysUntilDeadline = (deadline) => {
  if (!deadline) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadlineDate = new Date(deadline);
  deadlineDate.setHours(0, 0, 0, 0);
  const diffTime = deadlineDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

// Check if deadline has passed
export const isDeadlinePassed = (deadline) => {
  return daysUntilDeadline(deadline) < 0;
};

// Check if deadline is within 7 days
export const isDeadlineExpiring = (deadline) => {
  const days = daysUntilDeadline(deadline);
  return days >= 0 && days <= 7;
};
