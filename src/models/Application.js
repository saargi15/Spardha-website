import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema({
  userId: {
    type: String, // Or mongoose.Schema.Types.ObjectId if referencing User model
    required: true,
  },
  studentName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['internship', 'ambassador'],
    required: true,
  },
  roleApplied: {
    type: String, // e.g., 'Web Development Intern', 'Campus Ambassador Delhi Region'
    required: true,
  },
  college: {
    type: String,
    required: true,
  },
  yearOfStudy: {
    type: String,
    required: true,
  },
  resumeLink: {
    type: String,
    default: '',
  },
  whyJoin: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  }
}, {
  timestamps: true,
});

export default mongoose.models.Application || mongoose.model('Application', ApplicationSchema);
