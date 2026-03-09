const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: 'c:/Users/el mehdi/Desktop/FIIT/backend/.env' });
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Course = require('./models/Course');

async function testCheckout() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const course = await Course.findOne({ price: { $gt: 0 } });
        if (!course) {
            console.log('No paid course found');
            process.exit(0);
        }

        console.log(`Testing checkout for course: ${course.title.fr} (${course.price} MAD)`);

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [{
                price_data: {
                    currency: 'mad',
                    product_data: {
                        name: course.title.fr,
                        description: course.description.fr?.substring(0, 200),
                    },
                    unit_amount: Math.round(course.price * 100),
                },
                quantity: 1
            }],
            mode: 'payment',
            success_url: `${process.env.CLIENT_URL}/payment/success`,
            cancel_url: `${process.env.CLIENT_URL}/payment/cancel`,
        });

        console.log('Session created successfully:', session.url);
        process.exit(0);
    } catch (error) {
        console.error('Stripe error:', error);
        process.exit(1);
    }
}

testCheckout();
