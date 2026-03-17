// @desc    Analyze resume
// @route   POST /api/resume/analyze
// @access  Private
export const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a PDF file' });
    }

    // Dummy analysis
    const analysis = {
      score: Math.floor(Math.random() * 30) + 70, // 70-100
      feedback: {
        strengths: [
          'Clear formatting and structure',
          'Relevant work experience',
          'Good use of action verbs'
        ],
        improvements: [
          'Add more quantifiable achievements',
          'Include relevant technical skills',
          'Optimize for ATS keywords'
        ],
        suggestions: [
          'Consider adding a summary section',
          'Highlight key projects with metrics',
          'Include certifications if any'
        ]
      },
      fileName: req.file.filename,
      uploadDate: new Date()
    };

    res.json(analysis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
