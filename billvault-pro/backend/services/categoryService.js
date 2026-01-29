// Static categories service
const categories = [
  'Food & Dining',
  'Fashion & Clothing',
  'Electronics',
  'Home & Garden',
  'Health & Beauty',
  'Sports & Fitness',
  'Books & Media',
  'Transportation',
  'Entertainment',
  'Groceries',
  'Utilities',
  'Other'
];

const getCategories = () => {
  return categories;
};

const validateCategory = (category) => {
  return categories.includes(category);
};

module.exports = {
  getCategories,
  validateCategory
};