// Mock OCR service for bill scanning
const scanBill = async (imageBase64) => {
  // Simulate OCR processing time
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Mock extracted data based on image (in real app, use OCR API)
  const mockData = {
    merchantName: 'Sample Store',
    amount: 1250.50,
    items: [
      { name: 'Product A', quantity: 2, price: 500.00 },
      { name: 'Product B', quantity: 1, price: 250.50 }
    ],
    orderId: 'ORD123456',
    gstAmount: 125.05,
    confidence: Math.floor(Math.random() * 20) + 80 // 80-99%
  };

  return {
    ...mockData,
    confidence: mockData.confidence
  };
};

module.exports = {
  scanBill
};