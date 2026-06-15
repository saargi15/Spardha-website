import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  date: {
    type: String, // 'YYYY-MM-DD'
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  capacity: {
    type: Number,
    required: true,
  },
  registeredCount: {
    type: Number,
    default: 0,
  },
  speakers: {
    type: [String],
    default: [],
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
  }
}, {
  timestamps: true,
});

export default mongoose.models.Event || mongoose.model('Event', EventSchema);
