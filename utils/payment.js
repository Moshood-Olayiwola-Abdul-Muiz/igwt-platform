export const getStripeCheckoutConfig = ({ priceId, trialDays = 7 }) => ({
  mode: 'subscription',
  line_items: [{ price: priceId, quantity: 1 }],
  subscription_data: {
    trial_period_days: trialDays
  },
  success_url: 'https://your-domain.com/dashboard?checkout=success',
  cancel_url: 'https://your-domain.com/pricing?checkout=cancel'
});
