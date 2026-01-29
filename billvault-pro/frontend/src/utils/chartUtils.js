// Chart.js utility functions

export const createSpendingChartConfig = (data) => {
  return {
    type: 'line',
    data: {
      labels: data.map(item => item.date),
      datasets: [{
        label: 'Daily Spending',
        data: data.map(item => item.amount),
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (value) => `₹${value}`
          }
        }
      }
    }
  };
};

export const createCategoryPieConfig = (data) => {
  const colors = [
    '#667eea', '#764ba2', '#f093fb', '#f5576c',
    '#4facfe', '#00f2fe', '#fa709a', '#fee140'
  ];

  return {
    type: 'doughnut',
    data: {
      labels: data.map(item => item.category),
      datasets: [{
        data: data.map(item => item.amount),
        backgroundColor: colors.slice(0, data.length),
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  };
};

export const createMerchantBarConfig = (data) => {
  return {
    type: 'bar',
    data: {
      labels: data.map(item => item.name),
      datasets: [{
        label: 'Total Spent',
        data: data.map(item => item.totalSpent),
        backgroundColor: '#667eea',
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (value) => `₹${value}`
          }
        }
      }
    }
  };
};