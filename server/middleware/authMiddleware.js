import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import College from '../models/College.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      if (decoded.type === 'college') {
        req.user = await College.findById(decoded.id).select('-password');
        req.userType = 'college';
      } else {
        req.user = await User.findById(decoded.id).select('-password');
        req.userType = 'student';
      }
      
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};
