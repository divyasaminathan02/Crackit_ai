// @desc    Start mock interview
// @route   POST /api/interview/start
// @access  Private
export const startInterview = async (req, res) => {
  try {
    const { role, experience } = req.body;

    // Dummy AI response
    const response = {
      message: 'Interview started successfully',
      question: `Tell me about your experience with ${role} development and how you've applied it in your ${experience} years of experience.`,
      interviewId: Date.now().toString()
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get interview response
// @route   POST /api/interview/respond
// @access  Private
export const getInterviewResponse = async (req, res) => {
  try {
    const { answer, interviewId } = req.body;

    // Dummy AI response
    const questions = [
      'Can you explain a challenging project you worked on?',
      'How do you handle tight deadlines?',
      'What are your strengths and weaknesses?',
      'Where do you see yourself in 5 years?'
    ];

    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];

    const response = {
      nextQuestion: randomQuestion,
      feedback: 'Good answer! Keep it concise and relevant.',
      interviewId
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    End interview and get results
// @route   POST /api/interview/end
// @access  Private
export const endInterview = async (req, res) => {
  try {
    const { interviewId } = req.body;

    // Dummy results
    const results = {
      score: Math.floor(Math.random() * 30) + 70, // 70-100
      feedback: 'Overall good performance. Work on providing more specific examples.',
      strengths: ['Communication', 'Technical knowledge', 'Problem-solving'],
      improvements: ['Be more concise', 'Provide quantifiable results'],
      interviewId
    };

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
