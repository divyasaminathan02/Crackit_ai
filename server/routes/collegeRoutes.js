import express from 'express';
import { collegeLogin, getCollegeProfile } from '../controllers/collegeController.js';
import { createCompanyVisit, getCollegeVisits, updateCompanyVisit, deleteCompanyVisit } from '../controllers/companyVisitController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Auth routes
router.post('/login', collegeLogin);
router.get('/profile', protect, getCollegeProfile);

// Company visit routes
router.route('/visits')
  .get(protect, getCollegeVisits)
  .post(protect, createCompanyVisit);

router.route('/visits/:id')
  .put(protect, updateCompanyVisit)
  .delete(protect, deleteCompanyVisit);

export default router;