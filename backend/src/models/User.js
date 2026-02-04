import mongoose from 'mongoose';

const SubscriptionSchema = new mongoose.Schema({
  status: { type: String, default: 'trialing' },
  stripeCustomerId: String,
  stripeSubscriptionId: String,
  trialEndsAt: Date,
  currentPeriodEnd: Date
}, { _id: false });

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['buyer', 'freelancer', 'admin'], default: 'freelancer' },
  skills: [String],
  rating: { type: Number, default: 5 },
  subscription: SubscriptionSchema
}, { timestamps: true });

export default mongoose.model('User', UserSchema);
