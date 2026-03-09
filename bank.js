const express = require('express');
const router = express.Router();
const store = require('../models/store');
const { v4: uuidv4 } = require('uuid');

// GET all bank accounts
router.get('/', (req, res) => {
  res.json({ success: true, data: store.bankAccounts });
});

// POST add bank account
router.post('/', (req, res) => {
  const { name, balance = 0, type = 'savings' } = req.body;
  if (!name) {
    return res.status(400).json({ success: false, message: 'Bank name is required' });
  }
  const account = { id: uuidv4(), name, balance: parseFloat(balance), change: 0, type };
  store.bankAccounts.push(account);
  res.status(201).json({ success: true, data: account });
});

// DELETE bank account
router.delete('/:id', (req, res) => {
  const idx = store.bankAccounts.findIndex(a => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Account not found' });
  store.bankAccounts.splice(idx, 1);
  res.json({ success: true, message: 'Account removed' });
});

module.exports = router;
