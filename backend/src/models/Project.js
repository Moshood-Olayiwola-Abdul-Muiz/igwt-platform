import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  budget: Number,
  status: { type: String, enum: ['open', 'in_progress', 'completed'], default: 'open' },
  buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  freelancerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  skills: [String]
}, { timestamps: true });

export default mongoose.model('Project', ProjectSchema);
