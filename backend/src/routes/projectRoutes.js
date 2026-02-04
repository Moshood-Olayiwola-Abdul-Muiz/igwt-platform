import express from 'express';
import { applyToProject, createProject, listProjects } from '../controllers/projectController.js';
import requireAuth from '../middleware/requireAuth.js';

const router = express.Router();

router.get('/', listProjects);
router.post('/', requireAuth, createProject);
router.post('/:id/apply', requireAuth, applyToProject);

export default router;
