// OCR utility functions

export const processImageForOCR = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Create canvas for image processing
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // Resize image for better OCR
        const maxWidth = 1000;
        const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
        canvas.width = img.width * ratio;
        canvas.height = img.height * ratio;

        // Draw and enhance image
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Convert to base64
        const base64 = canvas.toDataURL('image/jpeg', 0.9);
        resolve(base64);
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const mockOCRProcessing = async (imageBase64) => {
  // Simulate OCR processing time
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Mock OCR results
  const results = {
    merchantName: 'Sample Store',
    amount: Math.floor(Math.random() * 5000) + 500,
    items: [
      { name: 'Product A', quantity: 1, price: 500 },
      { name: 'Product B', quantity: 2, price: 300 }
    ],
    orderId: 'ORD' + Math.random().toString(36).substr(2, 6).toUpperCase(),
    gstAmount: 0,
    confidence: Math.floor(Math.random() * 20) + 80
  };

  return results;
};

export const highlightTextRegions = (imageBase64, regions) => {
  // In a real implementation, this would draw rectangles on the image
  // For now, return the original image
  return imageBase64;
};