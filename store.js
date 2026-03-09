const { v4: uuidv4 } = require('uuid');

// In-memory data store (replace with DB in production)
const store = {
  wallet: {
    totalBalance: 45231.89,
    referralBalance: 2362,
    bonusBalance: 2362,
    currency: 'USD',
  },
  bankAccounts: [
    { id: uuidv4(), name: 'Citi Bank', balance: 5000000, change: 125, type: 'savings' },
    { id: uuidv4(), name: 'Barclays Bank', balance: 120353, change: 125, type: 'current' },
    { id: uuidv4(), name: 'Axis Bank', balance: 110353, change: 125, type: 'savings' },
    { id: uuidv4(), name: 'Barclays Bank', balance: 110353, change: -1222, type: 'current' },
  ],
  walletAccounts: [
    { id: uuidv4(), name: 'Wallet A', balance: 10000, change: 125 },
    { id: uuidv4(), name: 'Wallet B', balance: 5000, change: 125 },
    { id: uuidv4(), name: 'Wallet C', balance: 5000, change: 125 },
    { id: uuidv4(), name: 'Barclays Bank', balance: 5000, change: 125 },
  ],
  transactions: [
    { id: uuidv4(), type: 'deposit', label: 'Added to Wallet 1', amount: 21282, currency: 'GBP', date: '2025-05-22T18:35:00Z', status: 'success' },
    { id: uuidv4(), type: 'withdrawal', label: 'Withdrawn', amount: 15750, currency: 'USD', date: '2025-06-10T21:13:00Z', status: 'success' },
    { id: uuidv4(), type: 'deposit', label: 'Added to Wallet 2', amount: 7500, currency: 'EUR', date: '2025-07-01T11:03:00Z', status: 'success' },
    { id: uuidv4(), type: 'withdrawal', label: 'Withdrawn', amount: 3200, currency: 'USD', date: '2025-07-05T09:20:00Z', status: 'pending' },
    { id: uuidv4(), type: 'deposit', label: 'Added to Wallet 1', amount: 9800, currency: 'USD', date: '2025-07-08T14:45:00Z', status: 'success' },
  ],
  chartData: Array.from({ length: 60 }, (_, i) => ({
    date: new Date(2025, 3, 1 + i).toISOString().split('T')[0],
    value: 30000 + Math.random() * 20000,
  })),
};

module.exports = store;
