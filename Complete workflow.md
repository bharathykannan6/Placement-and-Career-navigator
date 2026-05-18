# Placement & Career Navigator — Complete Workflow

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Current Project Structure](#2-current-project-structure)
3. [What Has Been Done](#3-what-has-been-done)
4. [What Needs to Be Done](#4-what-needs-to-be-done)
5. [Architecture & Full Workflow](#5-architecture--full-workflow)
6. [Page-by-Page Breakdown](#6-page-by-page-breakdown)
7. [Backend API Reference](#7-backend-api-reference)
8. [Database Schema](#8-database-schema)
9. [Frontend ↔ Backend Connection Plan](#9-frontend--backend-connection-plan)
10. [Development Roadmap & Priority Order](#10-development-roadmap--priority-order)

---

## 1. Project Overview

**Placement & Career Navigator (PCNavigator)** is a full-stack web application designed to help students prepare for campus placements. It provides career exploration, skill roadmaps, a resume builder, interview question banks, mentor stories, and curated resources — all in one platform.

**Tech Stack:**
- **Frontend:** HTML, CSS, JavaScript (Vanilla)
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (via Mongoose)
- **Auth:** JWT (JSON Web Tokens) + bcryptjs
- **Storage (current):** localStorage (browser-side, temporary)

---

## 2. Current Project Structure

```
Placement and career navigator/
├── backend/
│   ├── .env                          ← MongoDB URI, JWT secret, port
│   ├── .gitignore
│   ├── package.json                  ← Dependencies: express, mongoose, bcryptjs, jsonwebtoken, dotenv, cors
│   ├── server.js                     ← Main Express server entry point
│   ├── config/
│   │   └── db.js                     ← MongoDB connection via Mongoose
│   ├── controllers/
│   │   ├── authController.js         ← Register + Login logic
│   │   └── userController.js         ← Get profile, Update profile, Get all users (admin)
│   ├── middleware/
│   │   └── authMiddleware.js         ← JWT verification middleware (protect routes)
│   ├── models/
│   │   └── User.js                   ← Mongoose schema: name, email, password, role, profile
│   └── routes/
│       ├── authRoutes.js             ← POST /api/auth/register, POST /api/auth/login
│       └── userRoutes.js             ← GET/PUT /api/users/profile, GET /api/users (admin)
│
└── frontend/
    ├── shared.js                     ← Navbar, footer, dark mode, auth helpers, toast, AOS, gamification
    ├── style.css                     ← Global design system (variables, layout, components)
    │
    ├── 1.home.html + home.css + home.js          ← Landing page
    ├── 2.career.html + career.css + career.js    ← Career explorer (8 roles)
    ├── 3.skills.html + skills.css + skills.js    ← Skill roadmap with XP system
    ├── 4.resume.html + resume.css + resume.js    ← Resume builder + live preview + ATS scoring
    ├── 5.interview.html + interview.css + interview.js  ← Question bank + quiz + timer
    ├── 6.mentor.html + mentor.css + mentor.js    ← Mentor cards + community stories
    ├── 7.resources.html + resources.css + resources.js  ← Platform cards + bookmarks
    ├── 8.login.html + login.css + login.js       ← Login / Register form
    │
    ├── dashboard.html + dashboard.css            ← Student personal dashboard
    ├── admin.html                                ← Admin panel (password-locked)
    ├── feedback.html + feedback.css              ← Feedback submission + display
    │
    └── assets: home.png, mentor.png, bg-career.png, bg-resume.png
```

---

## 3. What Has Been Done

### ✅ Backend (Node.js + Express + MongoDB)

| Item | Status | Details |
|------|--------|---------|
| Express server setup | ✅ Done | `server.js` — CORS, JSON, routes wired |
| MongoDB connection | ✅ Done | `config/db.js` via Mongoose |
| User model | ✅ Done | Fields: name, email, password (hashed), role (student/mentor/admin), profile (college, branch, graduationYear, skills, resumeUrl) |
| Auth — Register | ✅ Done | `POST /api/auth/register` — validates, hashes password, returns JWT |
| Auth — Login | ✅ Done | `POST /api/auth/login` — verifies credentials, returns JWT |
| JWT middleware | ✅ Done | `authMiddleware.js` — protects private routes with Bearer token |
| User — Get Profile | ✅ Done | `GET /api/users/profile` — returns logged-in user's data (minus password) |
| User — Update Profile | ✅ Done | `PUT /api/users/profile` — updates name + profile fields |
| Admin — Get All Users | ✅ Done | `GET /api/users` — admin-only, returns all users |
| Password hashing | ✅ Done | bcryptjs pre-save hook on User model |
| Environment config | ✅ Done | `.env` for `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT` |
| Dev server (nodemon) | ✅ Done | `npm run dev` restarts server on file changes |

### ✅ Frontend — Shared Infrastructure

| Item | Status | Details |
|------|--------|---------|
| Global design system | ✅ Done | `style.css` — CSS variables, dark mode, cards, buttons, badges, modals, forms, grid, responsive |
| Shared utilities (`shared.js`) | ✅ Done | Navbar render, footer render, dark mode toggle, auth helpers (getUser, setUser, logout, requireAuth), progress tracking, toast notifications, AOS scroll animation, counter animations, modal helpers, tabs, accordions, badges system, streak tracker |
| Dark mode | ✅ Done | Persisted in localStorage, toggled via navbar button |
| Responsive navbar | ✅ Done | Mobile hamburger menu, active page highlighting, auth-aware (shows name/logout if logged in) |
| Toast notifications | ✅ Done | Success, error, info, warning toasts with auto-dismiss |
| Scroll-to-top button | ✅ Done | Appears after 400px scroll |
| AOS animations | ✅ Done | Intersection Observer–based fade-in-on-scroll |
| Gamification system | ✅ Done | 6 badges (explorer, builder, quizAce, learner, storyteller, bookworm), XP system, streak tracker — all stored in localStorage |

### ✅ Frontend — Pages

#### Home Page (`1.home.html` + `home.js` + `home.css`)
- Hero section with typing animation cycling: "Dream Job", "Top Company", "Tech Career", "Future Role"
- Animated particle background
- Live hero stats (readiness score + latest badge pulled from localStorage)
- Animated counters: 1,200+ students placed, 250+ companies, 500+ questions
- Announcement ticker (scrolling hiring drives and campus news)
- Features grid (links to all 6 modules)
- How It Works (4-step visual)
- Testimonials section (3 static cards)
- CTA section linking to login and dashboard

#### Career Explorer (`2.career.html` + `career.js` + `career.css`)
- 8 career cards: Software Developer, Data Scientist, Cloud Engineer, DevOps, UI/UX, Cybersecurity, ML Engineer, Business Analyst
- Filter chips: All, Development, Data, Cloud, Design, Security, Business
- Search bar (searches title, skills, category)
- Favorites (toggle heart, stored in localStorage)
- Detail modal: salary range, growth, work mode, demand rating, description, required skills, learning roadmap (numbered steps), top hiring companies
- Career view tracking → awards Explorer badge after 3 views

#### Skills Roadmap (`3.skills.html` + `skills.js` + `skills.css`)
- Tabbed interface: Beginner / Intermediate / Advanced
- 18 total skills (6 per level) with icons, descriptions, resource links, XP values, pre-set progress bars
- Mark as Done button (updates localStorage, re-renders node, awards Learner badge)
- XP bar with live level display (Beginner / Intermediate / Advanced based on total XP)
- Badges grid showing locked/unlocked status for all 6 badges
- Beginner quick-resource links (Coursera, CS50, GFG, LeetCode, The Odin Project)

#### Resume Builder (`4.resume.html` + `resume.js` + `resume.css`)
- Live two-panel layout: form (left) + real-time preview (right)
- Sections: Personal Info (name, title, email, phone, LinkedIn, GitHub), Summary, Education (degree, college, year, CGPA), Skills (comma-separated chips), Experience (dynamic add/remove entries), Projects (dynamic add/remove), Certifications
- ATS scoring engine: checks completeness (name, email, phone, LinkedIn, summary length, degree, 4+ skills) + keyword density (23 industry keywords) + has experience + has projects. Score out of 100 with grade (Excellent/Good/Average/Needs Work)
- ATS tips display (top 3 missing items)
- Data auto-saved to localStorage on every keystroke
- Loads saved data on page refresh
- Awards Builder badge when ATS score ≥ 60

#### Interview Prep (`5.interview.html` + `interview.js` + `interview.css`)
- Question bank: 30 questions across DSA (8), OS (5), DBMS (5), CN (4), HR (8)
- Accordion-style expand/collapse per question with full answer
- Filter chips by category + search bar
- Random Question generator (category-selectable)
- Quiz Mode: 10-question timed quiz with 20-second countdown per question, MCQ options, live score, correct/wrong feedback with explanation, results screen with SVG gauge
- Awards QuizAce badge (≥80%) and saves quiz score to progress
- Streak badge display (updates on visit)

#### Mentor & Stories (`6.mentor.html` + `mentor.js` + `mentor.css`)
- 6 mentor profile cards: name, initials avatar, role, company, years of experience, personal placement tip
- Community Stories section: 3 default stories + user-submitted stories
- Story cards: author, company, role, package, story text, date, like button (toggle, stored per story per browser)
- Submit Story form: name, company, role, package (optional), story text → saved to localStorage → awards Storyteller badge
- Stories visible in Admin panel

#### Placement Resources (`7.resources.html` + `resources.js` + `resources.css`)
- 15 curated platform cards (LeetCode, GFG, HackerRank, Codeforces, Coursera, YouTube/Striver, HackerEarth, Udemy, Internshala, LinkedIn, CodeChef, IndiaBix, The Odin Project, Naukri, AtCoder)
- Filter: All, Coding, Learning, Mock Tests, Placement + Easy/Medium/Hard difficulty
- Search by name, description, or tags
- Bookmark toggle (stored in localStorage) → awards Bookworm badge at 5 bookmarks
- Visit button with confirmation modal showing URL before navigating

#### Login / Register (`8.login.html` + `login.js` + `login.css`)
- Split-panel design: left branding + right form
- Tabbed: Login / Register (switches without page reload)
- Register: collects name, email, college, target role (dropdown), password; validates and stores in localStorage (`pcn_users`); auto-logs in and redirects to dashboard
- Login: looks up in localStorage users array; sets `pcn_user` in localStorage; redirects to dashboard
- Password visibility toggle, password strength meter (4-segment visual)
- Remember Me checkbox
- Enter key support for both forms
- Redirect to dashboard if already logged in

> ⚠️ **Note:** Login/Register currently uses **localStorage only** — NOT connected to the backend API yet.

#### Dashboard (`dashboard.html` + `dashboard.css`)
- Auth-guarded: redirects to login if no `pcn_user` in localStorage
- Welcome row: personalised greeting (morning/afternoon/evening) + user name + initials avatar
- 4 stat cards: Readiness Score %, Badges Earned, Day Streak 🔥, Skills Completed
- SVG radial gauge for placement readiness (animated fill)
- Badge chips for earned badges
- Module progress bars: Skills Roadmap, Resume Builder, Interview Quiz, Career Explored
- Quick Links grid (8 tiles for all pages)
- Streak card with flame emoji and day count
- Profile card: name, email, college, target role, member since
- All data read from localStorage (progress, badges, xp, streak, resume)

#### Admin Panel (`admin.html`)
- Password-locked screen (hardcoded: `admin123`)
- Stats: registered users, feedbacks, stories, skills completed, XP earned, badges, streak, readiness score
- Full tables: Registered Users, User Feedback, Placement Stories, Platform Activity Summary
- Clear data buttons for each table
- Refresh button
- Lock button (returns to password screen)
- All data read from localStorage

#### Feedback (`feedback.html` + `feedback.css`)
- Form: Name, Email (optional), Category dropdown (5 options), Star rating (1–5, clickable), Message
- Submits to localStorage `pcn_feedbacks` array
- Displays recent 10 feedbacks in reverse order with star display and date
- Visible in Admin panel

---

## 4. What Needs to Be Done

### 🔴 Critical — Backend Integration (Not Done)

The backend is fully built but the frontend is **not connected to it at all**. Everything currently uses localStorage. This is the most important gap.

| Task | Priority | Details |
|------|----------|---------|
| Connect Register to `POST /api/auth/register` | 🔴 Critical | Replace localStorage user creation in `login.js` |
| Connect Login to `POST /api/auth/login` | 🔴 Critical | Replace localStorage lookup in `login.js` |
| Store JWT in localStorage after login | 🔴 Critical | Save `token` from API response; use in all protected requests |
| Connect Dashboard to `GET /api/users/profile` | 🔴 Critical | Pull real user data from MongoDB instead of localStorage `pcn_user` |
| Connect Profile Update to `PUT /api/users/profile` | 🔴 Critical | Save college, branch, skills, etc. to MongoDB |
| Connect Admin Users table to `GET /api/users` | 🔴 Critical | Pull real registered users from MongoDB (currently only localStorage users) |
| Add Authorization header to all protected API calls | 🔴 Critical | `Authorization: Bearer <token>` header in all fetch calls |

### 🟠 High — Backend Models Missing

The backend currently only has the `User` model. All other platform data (skills progress, resume, quiz scores, stories, feedback, bookmarks) is stored in browser localStorage — which means data is lost if the user clears browser storage or switches devices.

| Model Needed | Priority | Fields |
|--------------|----------|--------|
| Progress model | 🟠 High | userId, skillsCompleted[], xp, quizScore, careerViews{}, resumeFilled, storiesRead, resourcesBookmarked |
| Resume model | 🟠 High | userId, name, title, email, phone, linkedin, github, summary, education{}, skills[], experience[], projects[], certifications[] |
| Story model | 🟠 High | authorId, authorName, company, role, package, text, likes, date |
| Feedback model | 🟠 High | name, email, category, rating, message, date |
| Bookmark model | 🟡 Medium | userId, resourceIds[] |

### 🟠 High — Backend Routes Missing

| Route | Method | Access | Purpose |
|-------|--------|--------|---------|
| `/api/progress` | GET | Private | Get user's full progress |
| `/api/progress` | PUT | Private | Update progress (skill done, quiz score, etc.) |
| `/api/resume` | GET | Private | Get user's saved resume |
| `/api/resume` | PUT | Private | Save/update resume data |
| `/api/stories` | GET | Public | Get all placement stories |
| `/api/stories` | POST | Private | Submit a new placement story |
| `/api/stories/:id/like` | PUT | Private | Toggle like on a story |
| `/api/feedback` | GET | Private/Admin | Get all feedback |
| `/api/feedback` | POST | Public | Submit feedback |
| `/api/admin/stats` | GET | Private/Admin | Get platform-wide stats |

### 🟡 Medium — Feature Improvements

| Feature | Priority | Details |
|---------|----------|---------|
| Resume PDF export | 🟡 Medium | The UI shows a "Download PDF" button but it is not implemented. Use `window.print()` with print CSS or a library like jsPDF/html2canvas to generate a downloadable PDF from the live preview panel |
| Real ATS scoring | 🟡 Medium | Current ATS score is purely client-side keyword matching. In future, this can call an API endpoint that does smarter analysis |
| Admin role enforcement | 🟡 Medium | Currently admin panel is locked by a hardcoded password (`admin123`). Should check `user.role === 'admin'` from the JWT on the backend |
| Forgot password flow | 🟡 Medium | No password reset mechanism exists. Needs email integration (e.g., Nodemailer + OTP) |
| Email verification on register | 🟡 Medium | Currently no email verification step |
| Pagination in admin tables | 🟡 Medium | Tables will grow large — add pagination or limit display |
| Search in admin panel | 🟡 Medium | No search across users/feedback/stories |
| Announcement ticker — dynamic | 🟡 Medium | Currently hardcoded. Should come from an admin-editable `Announcement` collection in MongoDB |

### 🟢 Lower Priority — Polish & Additional Features

| Feature | Priority | Details |
|---------|----------|---------|
| Career roadmap page per role | 🟢 Low | Dedicated pages for each career path instead of a modal |
| Mentor booking / contact form | 🟢 Low | Real mentors with a contact/book session form |
| Notification system | 🟢 Low | Bell icon + notifications for badges earned, new stories, etc. |
| Social sharing of achievements | 🟢 Low | Share badge or readiness score on LinkedIn/Twitter |
| Placement drive calendar | 🟢 Low | A real calendar showing upcoming drives (currently ticker is static) |
| Profile photo upload | 🟢 Low | Allow avatar upload stored in MongoDB (GridFS or cloud URL) |
| Company-wise question filter | 🟢 Low | Tag interview questions by company (TCS, Infosys, Amazon, etc.) |
| Progress charts (Chart.js) | 🟢 Low | Visualise skill progress over time on the dashboard |
| PWA support | 🟢 Low | Make the app installable as a Progressive Web App |
| SSL / deployment | 🟢 Low | Deploy backend to Railway/Render; frontend to Netlify/Vercel |

---

## 5. Architecture & Full Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                         BROWSER (User)                          │
│                                                                 │
│  HTML Pages: home, career, skills, resume, interview,           │
│              mentor, resources, login, dashboard, admin         │
│                                                                 │
│  CSS: style.css (global) + page-specific CSS files             │
│                                                                 │
│  JS: shared.js (utilities) + page-specific JS files            │
│       └── Uses fetch() to call backend APIs                    │
│       └── Stores JWT token in localStorage                     │
│       └── Stores progress/resume/gamification in localStorage  │
└───────────────────────┬─────────────────────────────────────────┘
                        │  HTTP/HTTPS (Fetch API)
                        │  Request: JSON body + Authorization: Bearer <token>
                        │  Response: JSON data
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                   BACKEND (Node.js + Express)                   │
│                                                                 │
│  server.js → app.use(cors()) + app.use(express.json())          │
│                                                                 │
│  Routes:                                                        │
│   POST   /api/auth/register    → authController.register        │
│   POST   /api/auth/login       → authController.login           │
│   GET    /api/users/profile    → protect → userController.get   │
│   PUT    /api/users/profile    → protect → userController.put   │
│   GET    /api/users            → protect → userController.all   │
│                                                                 │
│  Middleware:                                                     │
│   authMiddleware.protect → verifies JWT → sets req.user         │
│                                                                 │
│  Controllers:                                                    │
│   authController.js  → handles register/login logic             │
│   userController.js  → handles profile CRUD                     │
└───────────────────────┬─────────────────────────────────────────┘
                        │  Mongoose ODM
                        │  Connection string from .env MONGO_URI
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB Atlas)                      │
│                                                                 │
│  Collections:                                                   │
│   users        ← name, email, password(hashed), role, profile  │
│   [progress]   ← (to be built)                                  │
│   [resumes]    ← (to be built)                                  │
│   [stories]    ← (to be built)                                  │
│   [feedbacks]  ← (to be built)                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Request-Response Flow (Example: Login)

```
User clicks "Login" in 8.login.html
     │
     ▼
login.js: handleLogin()
     │  fetch('http://localhost:5000/api/auth/login', {
     │    method: 'POST',
     │    headers: { 'Content-Type': 'application/json' },
     │    body: JSON.stringify({ email, password })
     │  })
     │
     ▼
server.js → POST /api/auth/login → authController.login()
     │  User.findOne({ email })
     │  user.matchPassword(password)  ← bcrypt.compare()
     │  generateToken(user._id)       ← jwt.sign()
     │  res.json({ _id, name, email, role, token })
     │
     ▼
login.js receives response
     │  localStorage.setItem('pcn_user', JSON.stringify({ name, email, role }))
     │  localStorage.setItem('pcn_token', token)
     │  window.location.href = 'dashboard.html'
```

### Auth Flow for Protected Pages

```
User visits dashboard.html
     │
     ▼
shared.js: getUser() → reads pcn_user from localStorage
     │  if null → redirect to 8.login.html
     │
     ▼
dashboard.html fetch to GET /api/users/profile
     │  headers: { Authorization: 'Bearer ' + localStorage.getItem('pcn_token') }
     │
     ▼
authMiddleware.protect()
     │  jwt.verify(token, JWT_SECRET) → decoded.id
     │  User.findById(decoded.id).select('-password') → req.user
     │
     ▼
userController.getProfile()
     │  res.json(req.user)
     │
     ▼
dashboard.html renders user data from API response
```

---

## 6. Page-by-Page Breakdown

| Page | File(s) | Auth Required | Backend Connected | localStorage Used |
|------|---------|---------------|-------------------|-------------------|
| Home | 1.home.html, home.js, home.css | No | No | Yes (score, badges) |
| Careers | 2.career.html, career.js, career.css | No | No | Yes (favorites, views) |
| Skills | 3.skills.html, skills.js, skills.css | No | No | Yes (completedSkills, xp) |
| Resume Builder | 4.resume.html, resume.js, resume.css | No | No | Yes (pcn_resume) |
| Interview Prep | 5.interview.html, interview.js, interview.css | No | No | Yes (quizScore, streak) |
| Mentors | 6.mentor.html, mentor.js, mentor.css | No | No | Yes (pcn_stories) |
| Resources | 7.resources.html, resources.js, resources.css | No | No | Yes (pcn_bookmarks) |
| Login/Register | 8.login.html, login.js, login.css | No | ❌ Not connected | Yes (pcn_users, pcn_user) |
| Dashboard | dashboard.html, dashboard.css | Yes | ❌ Not connected | Yes (all progress data) |
| Admin | admin.html | Password only | ❌ Not connected | Yes (reads all pcn_* keys) |
| Feedback | feedback.html, feedback.css | No | ❌ Not connected | Yes (pcn_feedbacks) |

---

## 7. Backend API Reference

### Currently Working Endpoints

| Method | Endpoint | Auth | Body | Response |
|--------|----------|------|------|----------|
| GET | `/` | None | — | `{ message: 'API is running' }` |
| POST | `/api/auth/register` | None | `{ name, email, password, role? }` | `{ _id, name, email, role, token }` |
| POST | `/api/auth/login` | None | `{ email, password }` | `{ _id, name, email, role, token }` |
| GET | `/api/users/profile` | Bearer JWT | — | User object (no password) |
| PUT | `/api/users/profile` | Bearer JWT | `{ name?, profile: { college?, branch?, graduationYear?, skills?, resumeUrl? } }` | Updated user object |
| GET | `/api/users` | Bearer JWT (admin role) | — | Array of all users |

### Endpoints to Build

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | `/api/progress` | Bearer JWT | Get user's progress data |
| PUT | `/api/progress` | Bearer JWT | Update progress (skill done, quiz score, etc.) |
| GET | `/api/resume` | Bearer JWT | Get user's saved resume |
| PUT | `/api/resume` | Bearer JWT | Save/update full resume |
| GET | `/api/stories` | None | Get all placement stories |
| POST | `/api/stories` | Bearer JWT | Submit a story |
| PUT | `/api/stories/:id/like` | Bearer JWT | Toggle like |
| GET | `/api/feedback` | Bearer JWT (admin) | Get all feedback |
| POST | `/api/feedback` | None | Submit feedback |
| GET | `/api/admin/stats` | Bearer JWT (admin) | Get platform-wide stats |

---

## 8. Database Schema

### Users (existing)

```js
{
  name: String,              // required
  email: String,             // required, unique
  password: String,          // hashed with bcryptjs
  role: String,              // 'student' | 'mentor' | 'admin'  (default: 'student')
  profile: {
    college: String,
    branch: String,
    graduationYear: Number,
    skills: [String],
    resumeUrl: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Progress (to be built)

```js
{
  userId: ObjectId,          // ref: 'User'
  skillsCompleted: [String], // skill IDs e.g. ['b1', 'b2', 'i3']
  xp: Number,
  quizScore: Number,         // last quiz score percentage
  careerViews: Object,       // { 'swe': 3, 'ds': 1 }
  resumeFilled: Boolean,
  storiesRead: Number,
  resourcesBookmarked: Number,
  streak: Number,
  lastVisit: Date,
  updatedAt: Date
}
```

### Resume (to be built)

```js
{
  userId: ObjectId,          // ref: 'User'
  personalInfo: {
    name: String,
    title: String,
    email: String,
    phone: String,
    linkedin: String,
    github: String
  },
  summary: String,
  education: {
    degree: String,
    college: String,
    year: String,
    cgpa: String
  },
  skills: [String],
  experience: [{
    role: String,
    company: String,
    duration: String,
    description: String
  }],
  projects: [{
    name: String,
    stack: String,
    description: String
  }],
  certifications: [String],
  atsScore: Number,
  updatedAt: Date
}
```

### Story (to be built)

```js
{
  authorId: ObjectId,        // ref: 'User' (optional, can be anonymous)
  name: String,
  company: String,
  role: String,
  package: String,
  text: String,
  likes: Number,
  likedBy: [ObjectId],       // user IDs who liked
  date: Date
}
```

### Feedback (to be built)

```js
{
  name: String,
  email: String,
  category: String,
  rating: Number,            // 1–5
  message: String,
  createdAt: Date
}
```

---

## 9. Frontend ↔ Backend Connection Plan

This section gives the exact steps needed to wire the existing frontend to the backend.

### Step 1 — Add API base URL to shared.js

```js
// Add this to the top of shared.js
const API_BASE = 'http://localhost:5000';

function getToken() {
  return localStorage.getItem('pcn_token') || null;
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + getToken()
  };
}
```

### Step 2 — Update login.js: handleRegister()

Replace the current localStorage-based registration with:

```js
async function handleRegister() {
  // ... validation stays the same ...
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, role: 'student' })
  });
  const data = await res.json();
  if (!res.ok) { showError('reg-error', data.message); return; }
  localStorage.setItem('pcn_token', data.token);
  setUser({ name: data.name, email: data.email, role: data.role, _id: data._id });
  window.location.href = 'dashboard.html';
}
```

### Step 3 — Update login.js: handleLogin()

```js
async function handleLogin() {
  // ... validation stays the same ...
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) { showError('login-error', data.message); return; }
  localStorage.setItem('pcn_token', data.token);
  setUser({ name: data.name, email: data.email, role: data.role, _id: data._id });
  window.location.href = 'dashboard.html';
}
```

### Step 4 — Update dashboard.html to fetch profile from API

```js
const res = await fetch(`${API_BASE}/api/users/profile`, {
  headers: authHeaders()
});
const user = await res.json();
// Use 'user' to render dashboard instead of getUser() from localStorage
```

### Step 5 — Update shared.js: logout()

```js
function logout() {
  localStorage.removeItem('pcn_user');
  localStorage.removeItem('pcn_token');
  window.location.href = '8.login.html';
}
```

---

## 10. Development Roadmap & Priority Order

Work through these phases in order.

### Phase 1 — Backend Integration (Do This First)
1. Add `API_BASE`, `getToken()`, `authHeaders()` helpers to `shared.js`
2. Update `login.js` — connect Register to `POST /api/auth/register`
3. Update `login.js` — connect Login to `POST /api/auth/login`
4. Store JWT token in localStorage on login/register
5. Update `dashboard.html` — fetch real profile from `GET /api/users/profile`
6. Update `shared.js logout()` — clear both `pcn_user` and `pcn_token`
7. Test full Register → Login → Dashboard → Logout cycle end-to-end

### Phase 2 — Progress & Resume Persistence
1. Create `Progress` Mongoose model in backend
2. Create `PUT /api/progress` and `GET /api/progress` routes + controllers
3. Create `Resume` Mongoose model
4. Create `PUT /api/resume` and `GET /api/resume` routes + controllers
5. Update `skills.js` — save markDone() to API instead of localStorage
6. Update `resume.js` — save/load resume data from API instead of localStorage
7. Update `interview.js` — save quiz score to API
8. Update `dashboard.html` — load all progress data from API

### Phase 3 — Stories & Feedback Backend
1. Create `Story` and `Feedback` Mongoose models
2. Create routes: `GET/POST /api/stories`, `PUT /api/stories/:id/like`, `GET/POST /api/feedback`
3. Update `mentor.js` — load and submit stories via API
4. Update `feedback.html` — submit and load feedback via API
5. Update `admin.html` — load all users, feedback, stories from API endpoints

### Phase 4 — Resume PDF Export
1. Implement PDF download in `resume.js`
2. Option A (simple): `window.print()` with `@media print` CSS hiding the form panel
3. Option B (better): Use jsPDF + html2canvas to capture the preview panel as a PDF
4. Add "Download PDF" button functionality

### Phase 5 — Role-Based Admin Access
1. Remove hardcoded `admin123` password from `admin.html`
2. Check `user.role === 'admin'` from the JWT on the backend for `/api/users` endpoint
3. In `admin.html`, verify role from API before showing admin content
4. Create an admin user in MongoDB directly (set role: 'admin')

### Phase 6 — Polish & Deployment
1. Add loading spinners to all API fetch calls
2. Add error boundary UI (show friendly error if API is down)
3. Add environment config (switch API_BASE between localhost and production URL)
4. Deploy backend to Railway or Render (free tier)
5. Deploy frontend to Netlify or Vercel
6. Update `.env` with production MongoDB Atlas URI
7. Test everything on production

---

## Summary Table

| Category | Status |
|----------|--------|
| Frontend UI — all 11 pages | ✅ Complete |
| Global design system | ✅ Complete |
| Dark mode | ✅ Complete |
| Gamification (XP, badges, streak) | ✅ Complete |
| localStorage data (temporary) | ✅ Working |
| Backend server + Express | ✅ Complete |
| MongoDB + Mongoose connection | ✅ Complete |
| Auth API (register/login/JWT) | ✅ Complete |
| User model + profile API | ✅ Complete |
| Frontend ↔ Backend wiring | ❌ Not done |
| Progress model + API | ❌ Not done |
| Resume model + API | ❌ Not done |
| Stories model + API | ❌ Not done |
| Feedback model + API | ❌ Not done |
| Resume PDF export | ❌ Not done |
| Admin role enforcement via JWT | ❌ Not done |
| Email verification / password reset | ❌ Not done |
| Deployment | ❌ Not done |

---

*Document generated: March 2026 | Project: Placement & Career Navigator*
