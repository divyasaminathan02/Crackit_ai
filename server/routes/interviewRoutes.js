import express from 'express';
import { startInterview, getInterviewResponse, endInterview } from '../controllers/interviewController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/start', protect, startInterview);
router.post('/respond', protect, getInterviewResponse);
router.post('/end', protect, endInterview);

export default router;
