import Stripe from 'stripe';

const stripeSecret = process.env.STRIPE_SECRET_KEY || 'sk_test_your_key';

const stripe = new Stripe(stripeSecret, {
  apiVersion: '2023-10-16'
});

export default stripe;
