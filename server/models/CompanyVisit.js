import mongoose from 'mongoose';

const companyVisitSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true
  },
  college: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'College',
    required: true
  },
  visitDate: {
    type: Date,
    required: true
  },
  positions: [{
    role: String,
    count: Number,
    package: String,
    requirements: String
  }],
  eligibilityCriteria: {
    minCGPA: Number,
    branches: [String],
    backlogs: Number
  },
  registrationDeadline: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  description: String,
  contactPerson: {
    name: String,
    email: String,
    phone: String
  }
}, {
  timestamps: true
});

const CompanyVisit = mongoose.model('CompanyVisit', companyVisitSchema);

export default CompanyVisit;