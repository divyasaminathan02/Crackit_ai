import mongoose from 'mongoose';

const favoriteQuestionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  question: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question',
    required: true
  }
}, {
  timestamps: true
});

// Ensure user can't favorite same question twice
favoriteQuestionSchema.index({ user: 1, question: 1 }, { unique: true });

const FavoriteQuestion = mongoose.model('FavoriteQuestion', favoriteQuestionSchema);

export default FavoriteQuestion;
