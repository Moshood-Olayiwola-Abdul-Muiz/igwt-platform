import Project from '../models/Project.js';
import User from '../models/User.js';

export const getAnalytics = async (req, res) => {
  try {
    const [projectCount, userCount] = await Promise.all([
      Project.countDocuments(),
      User.countDocuments()
    ]);

    return res.json({
      projectCount,
      userCount,
      revenueEstimate: '$3 x active subscribers'
    });
  } catch (error) {
    return res.status(500).json({ message: 'Analytics failed', error: error.message });
  }
};
