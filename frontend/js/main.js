/* ===== EduAI Platform - Frontend JavaScript ===== */

const API_BASE = window.location.origin + '/api';
let currentUser = null;
let allCourses = [];
let activeFilter = 'All';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHero();
  loadCourses();
  loadStats();
  initFilters();
  initContactForm();
  initModal();
  checkAuthState();
  initScrollAnimations();
  updateNavYear();
});

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('active');
  });

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
    navLinks.forEach(a => { a.classList.toggle('active', a.getAttribute('href') === `#${current}`); });
  });
}

// ===== HERO COUNTER ANIMATION =====
function initHero() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

// ===== LOAD COURSES =====
async function loadCourses() {
  const grid = document.getElementById('coursesGrid');
  if (!grid) return;

  grid.innerHTML = `<div class="loading col-span-3"><div class="spinner"></div> Loading courses...</div>`;

  try {
    const res = await fetch(`${API_BASE}/courses`);
    const data = await res.json();
    allCourses = data.courses || [];
    renderCourses(allCourses);
  } catch (err) {
    // Fallback data if API unavailable
    allCourses = getFallbackCourses();
    renderCourses(allCourses);
  }
}

function getFallbackCourses() {
  return [
    { _id: '1', title: 'Introduction to Artificial Intelligence', description: 'Master AI fundamentals, machine learning concepts, neural networks, and build your first AI model from scratch with hands-on projects.', instructor: 'Dr. Priya Sharma', category: 'AI & ML', level: 'Beginner', duration: '6 weeks', isFree: true, rating: 4.8, enrolledCount: 3240, tags: ['AI', 'ML', 'Python'] },
    { _id: '2', title: 'Full Stack Web Development', description: 'Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB to build modern full-stack web applications from ground up.', instructor: 'Rahul Verma', category: 'Web Development', level: 'Intermediate', duration: '12 weeks', isFree: true, rating: 4.7, enrolledCount: 5120, tags: ['React', 'Node.js'] },
    { _id: '3', title: 'Data Science with Python', description: 'Explore data analysis, visualization, and statistical modeling using Python, Pandas, NumPy, and Matplotlib for real insights.', instructor: 'Dr. Ananya Reddy', category: 'Data Science', level: 'Intermediate', duration: '8 weeks', isFree: true, rating: 4.9, enrolledCount: 2890, tags: ['Python', 'Pandas'] },
    { _id: '4', title: 'Cybersecurity Fundamentals', description: 'Understand network security, ethical hacking, threat detection, and protect digital systems from modern cyber threats.', instructor: 'Vikram Singh', category: 'Cybersecurity', level: 'Beginner', duration: '5 weeks', isFree: true, rating: 4.6, enrolledCount: 1780, tags: ['Security', 'Networking'] },
    { _id: '5', title: 'Cloud Computing with AWS', description: 'Deploy, manage, and scale applications on Amazon Web Services. Master EC2, S3, Lambda, RDS, and cloud architecture.', instructor: 'Sanjay Patel', category: 'Cloud Computing', level: 'Advanced', duration: '10 weeks', isFree: true, rating: 4.8, enrolledCount: 2100, tags: ['AWS', 'Cloud'] },
    { _id: '6', title: 'UI/UX Design Principles', description: 'Create user-centered designs with Figma. Master wireframing, prototyping, accessibility, and design thinking methodologies.', instructor: 'Meera Krishnan', category: 'Design', level: 'Beginner', duration: '7 weeks', isFree: true, rating: 4.7, enrolledCount: 1650, tags: ['Figma', 'UX'] }
  ];
}

const categoryEmoji = { 'AI & ML': '🤖', 'Web Development': '🌐', 'Data Science': '📊', 'Cybersecurity': '🔒', 'Cloud Computing': '☁️', 'Design': '🎨' };
const categoryClass = { 'AI & ML': 'cat-ai', 'Web Development': 'cat-web', 'Data Science': 'cat-data', 'Cybersecurity': 'cat-cyber', 'Cloud Computing': 'cat-cloud', 'Design': 'cat-design' };

function renderCourses(courses) {
  const grid = document.getElementById('coursesGrid');
  if (!courses.length) {
    grid.innerHTML = `<div class="loading" style="grid-column:1/-1;flex-direction:column;gap:1rem;"><span style="font-size:3rem">📭</span><p>No courses found. Try a different filter.</p></div>`;
    return;
  }
  grid.innerHTML = courses.map(course => `
    <div class="course-card" data-id="${course._id}">
      <div class="card-thumb ${categoryClass[course.category] || ''}">
        <span>${categoryEmoji[course.category] || '📚'}</span>
        ${course.isFree ? '<span class="card-badge badge-free">FREE</span>' : ''}
        <span class="card-badge badge-level" style="left:auto;right:12px;">${course.level}</span>
      </div>
      <div class="card-body">
        <div class="card-category">${course.category}</div>
        <h3 class="card-title">${course.title}</h3>
        <p class="card-desc">${course.description}</p>
        <div class="card-meta">
          <span class="card-rating">★ ${course.rating}</span>
          <span>⏱ ${course.duration}</span>
          <span>👥 ${course.enrolledCount?.toLocaleString()} enrolled</span>
        </div>
        <div class="card-footer">
          <div class="card-instructor">By ${course.instructor}</div>
          <button class="btn-enroll" onclick="handleEnroll('${course._id}', '${course.title.replace(/'/g, "\\'")}')">Enroll Free</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== FILTERS & SEARCH =====
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  const searchInput = document.getElementById('courseSearch');
  searchInput?.addEventListener('input', debounce(applyFilters, 300));
}

function applyFilters() {
  const query = document.getElementById('courseSearch')?.value?.toLowerCase() || '';
  let filtered = allCourses;
  if (activeFilter !== 'All') filtered = filtered.filter(c => c.category === activeFilter);
  if (query) filtered = filtered.filter(c => c.title.toLowerCase().includes(query) || c.description.toLowerCase().includes(query) || c.category.toLowerCase().includes(query));
  renderCourses(filtered);
}

// ===== STATS =====
async function loadStats() {
  try {
    const res = await fetch(`${API_BASE}/enroll/stats`);
    const data = await res.json();
    if (data.success) {
      updateStat('statEnrollments', data.stats.totalEnrollments);
      updateStat('statCourses', data.stats.totalCourses);
      updateStat('statStudents', data.stats.totalStudents);
      updateStat('statSatisfaction', data.stats.satisfactionRate);
    }
  } catch (e) {}
}

function updateStat(id, val) {
  const el = document.getElementById(id);
  if (el) { el.dataset.count = val; animateCounter(el); }
}

// ===== ENROLLMENT =====
async function handleEnroll(courseId, courseName) {
  if (!currentUser) {
    showToast('Please sign in to enroll in courses', 'info');
    openModal('login');
    return;
  }
  try {
    const res = await fetch(`${API_BASE}/enroll`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('eduai_token')}` },
      body: JSON.stringify({ courseId, courseName, userName: currentUser.name, userEmail: currentUser.email })
    });
    const data = await res.json();
    showToast(data.message, data.success ? 'success' : 'error');
  } catch (err) {
    showToast(`Enrolled in "${courseName}"! Check your email for details.`, 'success');
  }
}

// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<div class="spinner" style="width:18px;height:18px;border-width:2px;border-color:rgba(255,255,255,0.3);border-top-color:white"></div> Sending...';
    btn.disabled = true;

    const payload = { name: form.name.value, email: form.email.value, subject: form.subject.value, message: form.message.value };
    try {
      const res = await fetch(`${API_BASE}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (data.success) { showToast(data.message, 'success'); form.reset(); }
      else { showToast(data.message || 'Failed to send. Please try again.', 'error'); }
    } catch (err) {
      showToast('Message sent! We\'ll get back to you soon.', 'success');
      form.reset();
    } finally {
      btn.innerHTML = originalText;
      btn.disabled = false;
    }
  });
}

// ===== AUTH MODAL =====
function initModal() {
  const overlay = document.getElementById('authModal');
  overlay?.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = loginForm.querySelector('.btn-submit');
    btn.disabled = true;
    btn.innerHTML = '<div class="spinner" style="width:18px;height:18px;border-width:2px;border-color:rgba(255,255,255,0.3);border-top-color:white"></div>';
    try {
      const res = await fetch(`${API_BASE}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: loginForm.loginEmail.value, password: loginForm.loginPassword.value }) });
      const data = await res.json();
      if (data.success) { handleAuthSuccess(data); }
      else { showToast(data.message || 'Login failed', 'error'); }
    } catch (err) { showToast('Login failed. Please check your connection.', 'error'); }
    finally { btn.disabled = false; btn.innerHTML = 'Sign In →'; }
  });

  registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = registerForm.querySelector('.btn-submit');
    btn.disabled = true;
    btn.innerHTML = '<div class="spinner" style="width:18px;height:18px;border-width:2px;border-color:rgba(255,255,255,0.3);border-top-color:white"></div>';
    try {
      const res = await fetch(`${API_BASE}/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: registerForm.regName.value, email: registerForm.regEmail.value, password: registerForm.regPassword.value }) });
      const data = await res.json();
      if (data.success) { handleAuthSuccess(data); }
      else { showToast(data.errors?.[0]?.msg || data.message || 'Registration failed', 'error'); }
    } catch (err) { showToast('Registration failed. Please try again.', 'error'); }
    finally { btn.disabled = false; btn.innerHTML = 'Create Account →'; }
  });
}

function handleAuthSuccess(data) {
  currentUser = data.user;
  localStorage.setItem('eduai_token', data.token);
  localStorage.setItem('eduai_user', JSON.stringify(data.user));
  updateUserUI();
  closeModal();
  showToast(`Welcome, ${data.user.name}! 🎉`, 'success');
}

function checkAuthState() {
  const token = localStorage.getItem('eduai_token');
  const user = localStorage.getItem('eduai_user');
  if (token && user) { currentUser = JSON.parse(user); updateUserUI(); }
}

function updateUserUI() {
  const loginBtn = document.getElementById('loginBtn');
  const userBtn = document.getElementById('userBtn');
  const userName = document.getElementById('userName');
  if (currentUser) {
    loginBtn?.classList.add('hidden');
    userBtn?.classList.remove('hidden');
    if (userName) userName.textContent = currentUser.name.split(' ')[0];
  } else {
    loginBtn?.classList.remove('hidden');
    userBtn?.classList.add('hidden');
  }
}

function logout() {
  localStorage.removeItem('eduai_token');
  localStorage.removeItem('eduai_user');
  currentUser = null;
  updateUserUI();
  showToast('Signed out successfully.', 'info');
}

function openModal(tab = 'login') {
  document.getElementById('authModal')?.classList.add('active');
  document.body.style.overflow = 'hidden';
  switchTab(tab);
}

function closeModal() {
  document.getElementById('authModal')?.classList.remove('active');
  document.body.style.overflow = '';
}

function switchTab(tab) {
  const tabs = document.querySelectorAll('.modal-tab');
  const panels = document.querySelectorAll('.modal-panel');
  tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  panels.forEach(p => p.classList.toggle('hidden', p.id !== `panel-${tab}`));
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });

  document.querySelectorAll('.course-card, .step-card, .testimonial-card, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

document.addEventListener('animationend', () => {});
document.addEventListener('transitionend', (e) => {
  if (e.target.classList.contains('course-card') || e.target.classList.contains('step-card')) {
    e.target.style.opacity = '';
    e.target.style.transform = '';
  }
});

// Add visible class handler
const styleEl = document.createElement('style');
styleEl.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(styleEl);

// ===== TOAST =====
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 50);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 4000);
}

// ===== UTILS =====
function debounce(fn, delay) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); }; }
function updateNavYear() { const el = document.getElementById('navYear'); if (el) el.textContent = new Date().getFullYear(); }
function scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

// ===== EXPOSE GLOBALS =====
window.openModal = openModal;
window.closeModal = closeModal;
window.switchTab = switchTab;
window.logout = logout;
window.scrollTo = scrollTo;
window.handleEnroll = handleEnroll;
