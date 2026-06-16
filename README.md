# 🎓 EduAI Platform — Learn. Grow. Succeed.

> **A free, AI-powered online education platform built to democratize quality tech education across India.**

---

## 📌 Project Description

**EduAI Platform** is a full-stack web application that provides free, expert-led online courses in Artificial Intelligence, Web Development, Data Science, Cybersecurity, Cloud Computing, and UI/UX Design.

### 🎯 Why We Built This
India has over 600 million internet users, yet quality tech education remains out of reach for millions due to cost, geography, and language barriers. EduAI Platform directly addresses this by providing:
- **Zero-cost access** to professional-grade courses
- **AI-assisted personalization** for learning paths
- **Verified certificates** recognizable by employers
- **Mobile-friendly design** so learners in rural areas can access it on any device

### 🌍 Social Impact
| Problem | Our Solution |
|---------|-------------|
| Expensive courses (₹10,000–₹1,00,000+) | 100% Free, always |
| Urban-only quality education | Online, works on 2G/3G networks |
| No recognized credentials | Industry-verified digital certificates |
| Complex entry barriers | Sign up in 60 seconds, no prerequisites |

---

## 🗂️ Project Folder Structure

```
EduAI-Platform/                  ← ROOT FOLDER (open this in VS Code)
│
├── frontend/                    ← All Frontend Files
│   ├── index.html               ← Main HTML (Homepage, About, Courses, Contact)
│   ├── css/
│   │   └── style.css            ← Complete stylesheet (responsive)
│   └── js/
│       └── main.js              ← All JavaScript + API integration
│
├── backend/                     ← All Backend Files (Node.js + Express)
│   ├── server.js                ← Main Express server entry point
│   ├── .env                     ← Environment variables (edit this!)
│   ├── package.json             ← Backend dependencies
│   ├── config/
│   │   └── db.js                ← MongoDB connection
│   ├── models/
│   │   ├── User.js              ← User schema (register/login)
│   │   ├── Course.js            ← Course schema
│   │   └── Contact.js           ← Contact message schema
│   ├── routes/
│   │   ├── auth.js              ← POST /api/auth/login, /register, /me
│   │   ├── courses.js           ← GET  /api/courses, /api/courses/:id
│   │   ├── contact.js           ← POST /api/contact
│   │   └── enroll.js            ← POST /api/enroll, GET /api/enroll/stats
│   ├── middleware/
│   │   └── auth.js              ← JWT authentication middleware
│   └── scripts/
│       └── seed.js              ← Database seed script
│
├── .vscode/
│   ├── settings.json            ← VS Code workspace settings
│   ├── launch.json              ← Debug configuration (F5 to start)
│   └── extensions.json          ← Recommended extensions
│
├── package.json                 ← Root package.json (run from here)
├── .gitignore
└── README.md                    ← This file
```

---

## ⚙️ How Frontend Connects to Backend

```
Browser (frontend/index.html)
        │
        │  fetch('/api/courses')          ← Relative URL — no CORS issue
        │  fetch('/api/auth/login')
        │  fetch('/api/contact')
        ▼
Express Server (backend/server.js : PORT 5000)
        │
        ├── app.use(express.static('../frontend'))   ← Serves index.html + CSS + JS
        │
        ├── /api/auth    → routes/auth.js
        ├── /api/courses → routes/courses.js
        ├── /api/contact → routes/contact.js
        └── /api/enroll  → routes/enroll.js
                │
                ▼
        MongoDB (mongoose models)
```

> The backend **serves the frontend** — so there is only **one server to run**. No separate frontend server needed.

---

## 🚀 VS Code Setup & Run Commands

### STEP 1 — Prerequisites
Make sure you have these installed:
```
Node.js  v18+    →  https://nodejs.org
MongoDB          →  https://www.mongodb.com/try/download/community
VS Code          →  https://code.visualstudio.com
```

---

### STEP 2 — Open Project in VS Code
```bash
# Open VS Code, then open the EduAI-Platform folder:
# File → Open Folder → Select "EduAI-Platform"

# OR from terminal:
code EduAI-Platform
```

---

### STEP 3 — Install Dependencies
Open the **VS Code Integrated Terminal** (`` Ctrl+` ``) and run:
```bash
# Navigate into backend folder
cd backend

# Install all Node.js packages
npm install

# Go back to root
cd ..
```

---

### STEP 4 — Configure Environment
Open `backend/.env` in VS Code and set your MongoDB URI:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/eduai_platform
JWT_SECRET=your_super_secret_key_change_this
FRONTEND_URL=http://localhost:5000
```

---

### STEP 5 — Start MongoDB (new terminal tab)
```bash
# Windows (if installed as service, it's auto-started)
net start MongoDB

# macOS
brew services start mongodb-community

# Ubuntu / Linux
sudo systemctl start mongod

# Or run MongoDB directly:
mongod --dbpath /data/db
```

---

### STEP 6 — (Optional) Seed the Database
```bash
cd backend
node scripts/seed.js
```
This creates:
- 6 sample courses in MongoDB
- Demo account: `demo@eduai.com` / `demo123`
- Admin account: `admin@eduai.com` / `admin@2025`

---

### STEP 7 — Start the Server
```bash
# From the backend folder:
cd backend

# Production mode:
node server.js

# OR Development mode (auto-restarts on file changes):
npx nodemon server.js
```

**You should see:**
```
🚀 EduAI Platform Server running on http://localhost:5000
📚 Environment: development
✅ MongoDB Connected: localhost
🌐 Frontend served at: http://localhost:5000
```

---

### STEP 8 — Open in Browser
```
http://localhost:5000
```
Your full website is live! ✅

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/health` | Server health check | No |
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user → returns JWT | No |
| GET | `/api/auth/me` | Get logged-in user info | Yes (JWT) |
| GET | `/api/courses` | List all courses | No |
| GET | `/api/courses/:id` | Get single course | No |
| POST | `/api/contact` | Submit contact message | No |
| POST | `/api/enroll` | Enroll in a course | No |
| GET | `/api/enroll/stats` | Platform statistics | No |

---

## 🛠️ VS Code Useful Shortcuts

| Action | Shortcut |
|--------|----------|
| Open Terminal | Ctrl + ` |
| Open Folder | Ctrl + K, Ctrl + O |
| Split Terminal | Ctrl + Shift + 5 |
| Format Document | Shift + Alt + F |
| Start Debug (F5) | F5 |
| Search in files | Ctrl + Shift + F |

---

## 🧪 Test the API (using VS Code Thunder Client or browser)

```bash
# Health check
curl http://localhost:5000/api/health

# Get all courses
curl http://localhost:5000/api/courses

# Login with demo account
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@eduai.com","password":"demo123"}'
```

---

## 📱 Website Sections

| Section | Description |
|---------|-------------|
| **Hero** | Animated landing with live stats counter |
| **Stats Strip** | Real-time platform metrics from API |
| **About** | Mission, values, and platform features |
| **Courses** | Filterable, searchable course grid (API-powered) |
| **How It Works** | 4-step learning journey |
| **Testimonials** | Student success stories |
| **Contact** | Contact form connected to backend API |
| **Auth Modal** | Register/Login with JWT authentication |

---

## 🌐 Deployment (Uploading to File Manager / cPanel)

1. Run `npm install` inside `backend/` on your server
2. Upload the entire `EduAI-Platform` folder to your hosting `public_html` or root
3. Set environment variables in your hosting panel
4. Start the server with: `node backend/server.js`
5. Point your domain to `PORT 5000` using a reverse proxy (Nginx/Apache)

---

## 👨‍💻 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose ODM |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Security | Helmet, CORS, Rate Limiting |
| Dev Tools | Nodemon, VS Code |

---

*Built with ❤️ to make quality education free and accessible for every Indian learner.*
