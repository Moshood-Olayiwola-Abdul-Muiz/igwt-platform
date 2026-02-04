import stripe from '../utils/stripe.js';
import User from '../models/User.js';
import { sendEmail } from '../utils/email.js';

export const createSubscription = async (req, res) => {
  try {
    const { email, name } = req.body;

    const customer = await stripe.customers.create({
      email,
      name
    });

    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [{ price: process.env.STRIPE_PRICE_ID || 'price_your_id' }],
      trial_period_days: 7,
      payment_settings: {
        save_default_payment_method: 'on_subscription'
      }
    });

    const user = await User.findOneAndUpdate(
      { email },
      {
        subscription: {
          status: subscription.status,
          stripeCustomerId: customer.id,
          stripeSubscriptionId: subscription.id,
          trialEndsAt: subscription.trial_end ? new Date(subscription.trial_end * 1000) : null,
          currentPeriodEnd: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000)
            : null
        }
      },
      { new: true }
    );

    await sendEmail({
      to: email,
      subject: 'Welcome to IGWT PLATFORM - Trial Started',
      html: `<p>Hi ${name || 'there'},</p><p>Your 7-day free trial has started. Enjoy IGWT PLATFORM!</p>`
    });

    return res.status(201).json({ subscription, user });
  } catch (error) {
    return res.status(500).json({ message: 'Subscription failed', error: error.message });
  }
};
