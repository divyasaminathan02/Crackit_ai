import CompanyVisit from '../models/CompanyVisit.js';
import Company from '../models/Company.js';

export const createCompanyVisit = async (req, res) => {
  try {
    const companyVisit = await CompanyVisit.create({
      ...req.body,
      college: req.user._id
    });
    
    const populatedVisit = await CompanyVisit.findById(companyVisit._id)
      .populate('company', 'name logo industry')
      .populate('college', 'name code');
    
    res.status(201).json(populatedVisit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCollegeVisits = async (req, res) => {
  try {
    const visits = await CompanyVisit.find({ college: req.user._id })
      .populate('company', 'name logo industry')
      .sort({ visitDate: -1 });
    
    res.json(visits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCompanyVisit = async (req, res) => {
  try {
    const visit = await CompanyVisit.findOneAndUpdate(
      { _id: req.params.id, college: req.user._id },
      req.body,
      { new: true }
    ).populate('company', 'name logo industry');
    
    if (!visit) {
      return res.status(404).json({ message: 'Visit not found' });
    }
    
    res.json(visit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCompanyVisit = async (req, res) => {
  try {
    const visit = await CompanyVisit.findOneAndDelete({
      _id: req.params.id,
      college: req.user._id
    });
    
    if (!visit) {
      return res.status(404).json({ message: 'Visit not found' });
    }
    
    res.json({ message: 'Visit deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};