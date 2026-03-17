import Application from '../models/Application.js';

// @desc    Get all applications for user
// @route   GET /api/applications
// @access  Private
export const getApplications = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = { user: req.user._id };
    
    if (status) {
      filter.status = status;
    }

    const applications = await Application.find(filter).sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create application
// @route   POST /api/applications
// @access  Private
export const createApplication = async (req, res) => {
  try {
    const { company, position, status, appliedDate, notes } = req.body;

    const application = await Application.create({
      user: req.user._id,
      company,
      position,
      status,
      appliedDate,
      notes
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application
// @route   PUT /api/applications/:id
// @access  Private
export const updateApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedApplication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete application
// @route   DELETE /api/applications/:id
// @access  Private
export const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Application.findByIdAndDelete(req.params.id);
    res.json({ message: 'Application removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard stats
// @route   GET /api/applications/stats
// @access  Private
export const getStats = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user._id });

    const stats = {
      total: applications.length,
      applied: applications.filter(app => app.status === 'Applied').length,
      interview: applications.filter(app => app.status === 'Interview').length,
      rejected: applications.filter(app => app.status === 'Rejected').length,
      offer: applications.filter(app => app.status === 'Offer').length
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
