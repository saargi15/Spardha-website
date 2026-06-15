import mongoose from 'mongoose';

const CertificateSchema = new mongoose.Schema({
  certificateId: {
    type: String,
    required: true,
    unique: true,
  },
  studentName: {
    type: String,
    required: true,
  },
  programName: {
    type: String,
    required: true,
  },
  dateIssued: {
    type: String, // 'YYYY-MM-DD'
    required: true,
  },
  grade: {
    type: String,
    default: 'Outstanding',
  },
  verifyUrl: {
    type: String,
    required: true,
  }
}, {
  timestamps: true,
});

export default mongoose.models.Certificate || mongoose.model('Certificate', CertificateSchema);
