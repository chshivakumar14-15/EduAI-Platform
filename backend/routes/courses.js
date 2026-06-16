const express = require('express');
const router = express.Router();

// Static course data (works with or without MongoDB)
const staticCourses = [
  { _id: '1', title: 'Introduction to Artificial Intelligence', description: 'Master the fundamentals of AI, machine learning concepts, neural networks, and real-world applications. Build your first AI model from scratch.', instructor: 'Dr. Priya Sharma', category: 'AI & ML', level: 'Beginner', duration: '6 weeks', price: 0, isFree: true, rating: 4.8, enrolledCount: 3240, tags: ['AI', 'Machine Learning', 'Python'] },
  { _id: '2', title: 'Full Stack Web Development', description: 'Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB to build modern, responsive, full-stack web applications from the ground up.', instructor: 'Rahul Verma', category: 'Web Development', level: 'Intermediate', duration: '12 weeks', price: 0, isFree: true, rating: 4.7, enrolledCount: 5120, tags: ['HTML', 'CSS', 'React', 'Node.js'] },
  { _id: '3', title: 'Data Science with Python', description: 'Explore data analysis, visualization, and statistical modeling using Python, Pandas, NumPy, and Matplotlib for actionable insights.', instructor: 'Dr. Ananya Reddy', category: 'Data Science', level: 'Intermediate', duration: '8 weeks', price: 0, isFree: true, rating: 4.9, enrolledCount: 2890, tags: ['Python', 'Pandas', 'Data Analysis'] },
  { _id: '4', title: 'Cybersecurity Fundamentals', description: 'Understand network security, ethical hacking, threat detection, and protect digital systems from modern cyber threats.', instructor: 'Vikram Singh', category: 'Cybersecurity', level: 'Beginner', duration: '5 weeks', price: 0, isFree: true, rating: 4.6, enrolledCount: 1780, tags: ['Security', 'Networking', 'Ethical Hacking'] },
  { _id: '5', title: 'Cloud Computing with AWS', description: 'Deploy, manage, and scale applications on Amazon Web Services. Learn EC2, S3, Lambda, RDS, and cloud architecture best practices.', instructor: 'Sanjay Patel', category: 'Cloud Computing', level: 'Advanced', duration: '10 weeks', price: 0, isFree: true, rating: 4.8, enrolledCount: 2100, tags: ['AWS', 'Cloud', 'DevOps'] },
  { _id: '6', title: 'UI/UX Design Principles', description: 'Create user-centered designs with Figma, master wireframing, prototyping, accessibility standards, and design thinking methodologies.', instructor: 'Meera Krishnan', category: 'Design', level: 'Beginner', duration: '7 weeks', price: 0, isFree: true, rating: 4.7, enrolledCount: 1650, tags: ['Figma', 'UX', 'Prototyping'] }
];

// @route GET /api/courses
router.get('/', async (req, res) => {
  try {
    let Course;
    try { Course = require('../models/Course'); } catch(e) {}

    let courses = staticCourses;
    if (Course) {
      const dbCourses = await Course.find({ isPublished: true });
      if (dbCourses.length > 0) courses = dbCourses;
    }

    const { category, level, search } = req.query;
    if (category && category !== 'All') courses = courses.filter(c => c.category === category);
    if (level) courses = courses.filter(c => c.level === level);
    if (search) {
      const q = search.toLowerCase();
      courses = courses.filter(c => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || (c.tags && c.tags.some(t => t.toLowerCase().includes(q))));
    }

    res.json({ success: true, count: courses.length, courses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route GET /api/courses/:id
router.get('/:id', async (req, res) => {
  const course = staticCourses.find(c => c._id === req.params.id);
  if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
  res.json({ success: true, course });
});

module.exports = router;
