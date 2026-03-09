const express = require('express');
const router = express.Router();
const store = require('../models/store');
const { v4: uuidv4 } = require('uuid');

// GET wallet summary
router.get('/', (req, res) => {
  res.json({ success: true, data: store.wallet });
});

// GET chart data
router.get('/chart', (req, res) => {
  res.json({ success: true, data: store.chartData });
});

// GET wallet accounts
router.get('/accounts', (req, res) => {
  res.json({ success: true, data: store.walletAccounts });
});

// POST deposit
router.post('/deposit', (req, res) => {
  const { amount, currency = 'USD', walletId } = req.body;
  if (!amount || amount <= 0) {
    return res.status(400).json({ success: false, message: 'Invalid deposit amount' });
  }
  const numAmount = parseFloat(amount);
  store.wallet.totalBalance += numAmount;

  const tx = {
    id: uuidv4(),
    type: 'deposit',
    label: 'Added to Wallet',
    amount: numAmount,
    currency,
    date: new Date().toISOString(),
    status: 'success',
  };
  store.transactions.unshift(tx);

  res.json({ success: true, data: { transaction: tx, newBalance: store.wallet.totalBalance } });
});

// POST withdrawal
router.post('/withdraw', (req, res) => {
  const { amount, currency = 'USD' } = req.body;
  if (!amount || amount <= 0) {
    return res.status(400).json({ success: false, message: 'Invalid withdrawal amount' });
  }
  const numAmount = parseFloat(amount);
  if (numAmount > store.wallet.totalBalance) {
    return res.status(400).json({ success: false, message: 'Insufficient balance' });
  }
  store.wallet.totalBalance -= numAmount;

  const tx = {
    id: uuidv4(),
    type: 'withdrawal',
    label: 'Withdrawn',
    amount: numAmount,
    currency,
    date: new Date().toISOString(),
    status: 'success',
  };
  store.transactions.unshift(tx);

  res.json({ success: true, data: { transaction: tx, newBalance: store.wallet.totalBalance } });
});

module.exports = router;
