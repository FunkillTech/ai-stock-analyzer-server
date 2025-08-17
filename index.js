const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/api/analyze', (req, res) => {
  const { stock } = req.body;

  if (!stock) {
    return res.status(400).json({ error: 'Stock symbol is required.' });
  }

  // Dummy AI-based signal logic
  const signals = ['BUY', 'SELL', 'HOLD'];
  const randomSignal = signals[Math.floor(Math.random() * signals.length)];
  const randomConfidence = Math.floor(Math.random() * 30) + 70; // 70-99%

  res.json({
    stock: stock.toUpperCase(),
    signal: randomSignal,
    confidence: randomConfidence,
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
