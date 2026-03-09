const dotenv = require('dotenv');
dotenv.config({ path: 'c:/Users/el mehdi/Desktop/FIIT/backend/.env' });
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

async function testStripe() {
    try {
        console.log('Testing Stripe key...');
        const balance = await stripe.balance.retrieve();
        console.log('Stripe connection successful!');
        process.exit(0);
    } catch (error) {
        console.error('Stripe connection failed:', error.message);
        process.exit(1);
    }
}

testStripe();
