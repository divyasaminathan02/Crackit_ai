import express from 'express';
import { 
  getApplications, 
  createApplication, 
  updateApplication, 
  deleteApplication,
  getStats 
} from '../controllers/applicationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getApplications)
  .post(protect, createApplication);

router.get('/stats', protect, getStats);

router.route('/:id')
  .put(protect, updateApplication)
  .delete(protect, deleteApplication);

export default router;
