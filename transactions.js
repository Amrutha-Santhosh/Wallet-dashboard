const express = require('express');
const router = express.Router();
const store = require('../models/store');

// GET all transactions with optional filters
router.get('/', (req, res) => {
  let { type, status, limit = 20, offset = 0 } = req.query;
  let txs = [...store.transactions];
  if (type) txs = txs.filter(t => t.type === type);
  if (status) txs = txs.filter(t => t.status === status);
  const total = txs.length;
  txs = txs.slice(Number(offset), Number(offset) + Number(limit));
  res.json({ success: true, data: { transactions: txs, total, limit: Number(limit), offset: Number(offset) } });
});

// GET single transaction
router.get('/:id', (req, res) => {
  const tx = store.transactions.find(t => t.id === req.params.id);
  if (!tx) return res.status(404).json({ success: false, message: 'Transaction not found' });
  res.json({ success: true, data: tx });
});

module.exports = router;
