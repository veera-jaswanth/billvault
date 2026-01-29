// Export utility functions

export const exportToCSV = (data, filename) => {
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => `"${row[header] || ''}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};

export const exportToJSON = (data, filename) => {
  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};

export const generatePDF = async (bills, title) => {
  // In a real implementation, use jsPDF or similar library
  // For now, create a simple text export
  const content = bills.map(bill =>
    `${bill.merchantName} - ₹${bill.amount} - ${bill.purchaseDate}`
  ).join('\n');

  const blob = new Blob([content], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${title}.txt`;
  link.click();
};

export const shareBill = async (bill) => {
  const shareData = {
    title: `Bill from ${bill.merchantName}`,
    text: `I spent ₹${bill.amount} at ${bill.merchantName} on ${new Date(bill.purchaseDate).toLocaleDateString()}`,
    url: `${window.location.origin}/bill/${bill._id}`
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      console.error('Error sharing:', error);
    }
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
  }
};

export const generateQRCode = async (text) => {
  // In a real implementation, use qrcode library
  // For now, return a placeholder
  return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
};