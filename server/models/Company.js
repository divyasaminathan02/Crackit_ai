import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  logo: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    required: true
  },
  roles: [String],
  packageRange: {
    min: Number,
    max: Number
  },
  location: String,
  website: String,
  colleges: [String],
  hiringStats: {
    totalHired: Number,
    byRole: mongoose.Schema.Types.Mixed,
    bySalary: mongoose.Schema.Types.Mixed,
    byCollege: mongoose.Schema.Types.Mixed
  },
  interviewProcess: [{
    round: String,
    duration: String,
    description: String
  }],
  questionsAsked: [{
    question: String,
    type: String,
    difficulty: String
  }]
}, {
  timestamps: true
});

const Company = mongoose.model('Company', companySchema);

export default Company;
