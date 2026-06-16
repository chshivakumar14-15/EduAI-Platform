/**
 * EduAI Platform – Database Seed Script
 * Run: node backend/scripts/seed.js
 * Seeds demo courses and an admin user into MongoDB.
 */
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

// ── inline models (so seed runs standalone) ──────────────────────────────────
const UserSchema = new mongoose.Schema({
  name: String, email: { type: String, unique: true },
  password: String, role: { type: String, default: 'student' },
  createdAt: { type: Date, default: Date.now }
});
const CourseSchema = new mongoose.Schema({
  title: String, description: String, instructor: String,
  category: String, level: String, duration: String,
  price: { type: Number, default: 0 }, isFree: { type: Boolean, default: true },
  rating: Number, enrolledCount: Number, tags: [String],
  isPublished: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});
const User   = mongoose.model('User',   UserSchema);
const Course = mongoose.model('Course', CourseSchema);

const courses = [
  { title:'Introduction to Artificial Intelligence', description:'Master the fundamentals of AI, machine learning concepts, neural networks, and real-world applications. Build your first AI model from scratch with hands-on projects.', instructor:'Dr. Priya Sharma', category:'AI & ML', level:'Beginner', duration:'6 weeks', rating:4.8, enrolledCount:3240, tags:['AI','Machine Learning','Python'] },
  { title:'Full Stack Web Development', description:'Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB to build modern, responsive full-stack web applications from the ground up.', instructor:'Rahul Verma', category:'Web Development', level:'Intermediate', duration:'12 weeks', rating:4.7, enrolledCount:5120, tags:['HTML','CSS','React','Node.js'] },
  { title:'Data Science with Python', description:'Explore data analysis, visualization, and statistical modelling using Python, Pandas, NumPy, and Matplotlib for actionable insights.', instructor:'Dr. Ananya Reddy', category:'Data Science', level:'Intermediate', duration:'8 weeks', rating:4.9, enrolledCount:2890, tags:['Python','Pandas','Data Analysis'] },
  { title:'Cybersecurity Fundamentals', description:'Understand network security, ethical hacking, threat detection, and how to protect digital systems from modern cyber threats.', instructor:'Vikram Singh', category:'Cybersecurity', level:'Beginner', duration:'5 weeks', rating:4.6, enrolledCount:1780, tags:['Security','Networking','Ethical Hacking'] },
  { title:'Cloud Computing with AWS', description:'Deploy, manage, and scale applications on Amazon Web Services. Master EC2, S3, Lambda, RDS, and cloud architecture best practices.', instructor:'Sanjay Patel', category:'Cloud Computing', level:'Advanced', duration:'10 weeks', rating:4.8, enrolledCount:2100, tags:['AWS','Cloud','DevOps'] },
  { title:'UI/UX Design Principles', description:'Create user-centred designs with Figma. Master wireframing, prototyping, accessibility standards, and design thinking methodologies.', instructor:'Meera Krishnan', category:'Design', level:'Beginner', duration:'7 weeks', rating:4.7, enrolledCount:1650, tags:['Figma','UX','Prototyping'] }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Course.deleteMany({});
    await User.deleteMany({});

    // Insert courses
    await Course.insertMany(courses);
    console.log(`✅ Seeded ${courses.length} courses`);

    // Create demo student
    const hashedPass = await bcrypt.hash('demo123', 10);
    await User.create({ name:'Demo Student', email:'demo@eduai.com', password: hashedPass, role:'student' });
    console.log('✅ Demo user created  →  demo@eduai.com / demo123');

    // Create admin
    const adminPass = await bcrypt.hash('admin@2025', 10);
    await User.create({ name:'Admin User', email:'admin@eduai.com', password: adminPass, role:'admin' });
    console.log('✅ Admin user created  →  admin@eduai.com / admin@2025');

    console.log('\n🎉 Database seeded successfully!\n');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
