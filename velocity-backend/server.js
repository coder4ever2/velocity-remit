const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { v4: uuidv4 } = require('uuid');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Mock database
const users = [
  { id: 'Srinivas-US', balance_usd: 5000 },
  { id: 'Ramesh-India', balance_inr: 0 }
];

// Routes
app.get('/', (req, res) => {
  res.send('Velocity Backend is running ⚡️');
});

// Endpoint: Initiate Transfer
app.post('/api/transfer', async (req, res) => {
  const { fromUser, toUser, amount, currency } = req.body;

  if (!fromUser || !toUser || !amount) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  console.log(`[Transfer Request] From: ${fromUser} -> To: ${toUser} | Amount: $${amount}`);

  // 1. Simulate Check User Balance (US Bank)
  // In real app: Check Plaid/Stripe balance
  const sender = users.find(u => u.id === fromUser);
  if (!sender) {
      return res.status(404).json({ success: false, message: 'Sender not found' });
  }

  // 2. Simulate Conversion (USD -> USDC)
  // In real app: Call Bridge.xyz / Circle API
  const usdcAmount = amount; // 1:1 Peg
  console.log(`[Convert] Converted $${amount} to ${usdcAmount} USDC`);

  // 3. Simulate Blockchain Transfer (Solana/Base)
  // In real app: Execute on-chain transaction
  const txId = '0x' + uuidv4().replace(/-/g, ''); // Fake transaction hash
  console.log(`[Blockchain] Sent USDC on Solana. TxID: ${txId}`);

  // 4. Simulate Payout (USDC -> INR via UPI)
  // In real app: Call Decentro/RazorpayX API
  const exchangeRate = 83.50;
  const inrAmount = amount * exchangeRate;
  console.log(`[Payout] Sending ₹${inrAmount.toFixed(2)} to ${toUser} via UPI`);

  // Success Response
  res.json({
    success: true,
    message: 'Transfer Successful',
    txId: txId,
    amount_sent: amount,
    amount_received: inrAmount,
    currency_received: 'INR'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
