import Project from '../models/Project.js';

export const listProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    return res.json(projects);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch projects', error: error.message });
  }
};

export const createProject = async (req, res) => {
  try {
    const project = await Project.create({
      title: req.body.title,
      description: req.body.description,
      budget: req.body.budget,
      skills: req.body.skills,
      buyerId: req.user?.id
    });

    return res.status(201).json(project);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create project', error: error.message });
  }
};

export const applyToProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    project.freelancerId = req.user?.id;
    project.status = 'in_progress';
    await project.save();

    return res.json(project);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to apply', error: error.message });
  }
};
