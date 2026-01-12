const express = require('express');
const cors = require('cors');
const stripe = require('stripe')('sk_test_51SmtcWCwAWMlKmTqc7h7GohQSxJmgB0cffDmUyNC07vI1atPzrIoalDla1BWHqGPalySFqfYbOoz4afvtEQGZQka008sA0iUYy'); // Înlocuiește cu cheia ta secretă

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Endpoint pentru crearea Payment Intent
app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency } = req.body;
    
    if (!amount || !currency) {
      return res.status(400).json({ error: 'Amount and currency required' });
    }
    
    console.log(`BloomStudio - Creating payment for ${amount} ${currency}`);
    
    const paymentIntent = await stripe.paymentIntents.create({
      amount: parseInt(amount),
      currency: currency.toLowerCase(),
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        store: 'BloomStudio',
        timestamp: new Date().toISOString(),
      },
    });
    
    res.json({
      client_secret: paymentIntent.client_secret,
      payment_intent_id: paymentIntent.id,
    });
    
    console.log('✅ Payment intent created:', paymentIntent.id);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Test endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'BloomStudio Backend Running',
    timestamp: new Date().toISOString() 
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log('\Bloom========================================');
  console.log('BloomStudio Backend Started');
  console.log('========================================');
  console.log(` Server: http://localhost:${PORT}`);
  console.log(`Endpoint: http://localhost:${PORT}/create-payment-intent`);
  console.log('========================================\n');
});