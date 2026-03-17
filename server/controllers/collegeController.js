import jwt from 'jsonwebtoken';
import College from '../models/College.js';

const generateToken = (id) => {
  return jwt.sign({ id, type: 'college' }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

export const collegeLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const college = await College.findOne({ email });

    if (college && (await college.matchPassword(password))) {
      res.json({
        _id: college._id,
        name: college.name,
        email: college.email,
        code: college.code,
        type: 'college',
        token: generateToken(college._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCollegeProfile = async (req, res) => {
  try {
    const college = await College.findById(req.user._id).select('-password');
    res.json(college);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};