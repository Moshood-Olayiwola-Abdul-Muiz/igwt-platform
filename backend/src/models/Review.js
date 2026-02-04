import mongoose from 'mongoose';

const ReviewSchema = new mongoose.Schema({
  reviewerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  targetUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  rating: { type: Number, min: 1, max: 5 },
  feedback: String
}, { timestamps: true });

export default mongoose.model('Review', ReviewSchema);
