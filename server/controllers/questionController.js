import Question from '../models/Question.js';
import FavoriteQuestion from '../models/FavoriteQuestion.js';

// @desc    Get all questions
// @route   GET /api/questions
// @access  Private
export const getQuestions = async (req, res) => {
  try {
    const { topic, difficulty } = req.query;
    const filter = {};

    if (topic) filter.topic = topic;
    if (difficulty) filter.difficulty = difficulty;

    const questions = await Question.find(filter).sort({ createdAt: -1 });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get favorite questions
// @route   GET /api/questions/favorites
// @access  Private
export const getFavoriteQuestions = async (req, res) => {
  try {
    const favorites = await FavoriteQuestion.find({ user: req.user._id })
      .populate('question');
    
    const questions = favorites.map(fav => fav.question);
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add question to favorites
// @route   POST /api/questions/:id/favorite
// @access  Private
export const addFavorite = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const existingFavorite = await FavoriteQuestion.findOne({
      user: req.user._id,
      question: req.params.id
    });

    if (existingFavorite) {
      return res.status(400).json({ message: 'Question already in favorites' });
    }

    await FavoriteQuestion.create({
      user: req.user._id,
      question: req.params.id
    });

    res.json({ message: 'Added to favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove question from favorites
// @route   DELETE /api/questions/:id/favorite
// @access  Private
export const removeFavorite = async (req, res) => {
  try {
    await FavoriteQuestion.findOneAndDelete({
      user: req.user._id,
      question: req.params.id
    });

    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
