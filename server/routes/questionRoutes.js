import express from 'express';
import { 
  getQuestions, 
  getFavoriteQuestions, 
  addFavorite, 
  removeFavorite 
} from '../controllers/questionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getQuestions);
router.get('/favorites', protect, getFavoriteQuestions);
router.post('/:id/favorite', protect, addFavorite);
router.delete('/:id/favorite', protect, removeFavorite);

export default router;
