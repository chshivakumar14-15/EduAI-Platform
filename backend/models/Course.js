const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: 2000
  },
  instructor: {
    type: String,
    required: true,
    default: 'EduAI Team'
  },
  category: {
    type: String,
    enum: ['AI & ML', 'Web Development', 'Data Science', 'Cybersecurity', 'Mobile Dev', 'Cloud Computing', 'Design'],
    required: true
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  duration: { type: String, default: '4 weeks' },
  price: { type: Number, default: 0 },
  isFree: { type: Boolean, default: true },
  thumbnail: { type: String, default: '' },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  enrolledCount: { type: Number, default: 0 },
  tags: [String],
  isPublished: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Course', CourseSchema);
