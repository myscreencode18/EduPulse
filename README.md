# 🚀 EduPulse — Coaching Institute Management System

A complete, production-grade coaching institute management system built with MERN Stack + Tailwind CSS + Framer Motion.

---

## 🏗️ System Architecture

### 5-Layer Business System
| Layer | Purpose | Features |
|-------|---------|----------|
| **Attraction** | Lead Generation | Hyper-local landing pages, QR campaigns |
| **Trust** | Conversion Engine | Results proof, teacher clips, student journeys |
| **Conversion** | Lead → Admission | Multi-step CRM, WhatsApp automation, counseling |
| **Delivery** | Student Experience | Dashboard, tests, attendance, analytics |
| **Growth Loop** | Compounding Growth | Referral engine, parent portal, result amplification |

---

## 📁 Project Structure

```
coaching-system/
├── backend/                    # Node.js + Express + MongoDB
│   ├── models/
│   │   ├── Student.js          # Student with referral, streak, points
│   │   ├── User.js             # Admin, Teacher, Counselor, Parent
│   │   ├── Lead.js             # Full CRM lead with pipeline stages
│   │   ├── Course.js           # Course + Batch models
│   │   ├── Test.js             # Test + TestResult with subject/topic analysis
│   │   ├── Attendance.js       # Batch attendance with daily records
│   │   └── Counseling.js       # Counseling session booking
│   ├── routes/
│   │   ├── auth.js             # JWT auth for all roles
│   │   ├── students.js         # Student CRUD + dashboard analytics
│   │   ├── leads.js            # Lead CRM + funnel analytics + conversion
│   │   ├── tests.js            # Test creation, submission, auto-grading
│   │   ├── attendance.js       # Mark + query attendance
│   │   ├── courses.js          # Course + Batch management
│   │   ├── dashboard.js        # Admin analytics dashboard
│   │   ├── counseling.js       # Session booking + management
│   │   ├── referrals.js        # Referral code tracking
│   │   ├── whatsapp.js         # WhatsApp automation triggers
│   │   ├── parents.js          # Parent child-tracking portal
│   │   ├── teachers.js         # Teacher + teaching clips
│   │   └── results.js          # Leaderboard + result analytics
│   ├── middleware/
│   │   └── auth.js             # JWT protect + role authorization
│   ├── server.js               # Express + Socket.io server
│   └── seed.js                 # Database seed with sample data
│
├── frontend/                   # React + Tailwind + Framer Motion
│   └── src/
│       ├── context/
│       │   └── AuthContext.js  # Global auth state
│       ├── services/
│       │   └── api.js          # All API calls (Axios)
│       └── pages/
│           ├── landing/
│           │   ├── LandingPage.jsx       # Hero + multi-step lead form + results
│           │   ├── HyperLocalPage.jsx    # City/exam-targeted landing pages
│           │   └── DiagnosticTest.jsx    # Pre-admission test with instant analysis
│           ├── auth/
│           │   ├── Login.jsx             # Role-based login
│           │   └── Register.jsx          # 3-step student registration
│           ├── admin/
│           │   ├── AdminLayout.jsx       # Collapsible sidebar layout
│           │   ├── AdminDashboard.jsx    # Charts: leads, funnel, batch fill
│           │   ├── LeadsPage.jsx         # CRM: list + kanban + detail panel
│           │   ├── StudentsPage.jsx      # Student management + analytics
│           │   ├── BatchesPage.jsx       # Batch capacity + fill rate
│           │   ├── TestsPage.jsx         # Test management
│           │   ├── AttendancePage.jsx    # One-click attendance marking
│           │   ├── CounselingPage.jsx    # Session scheduling
│           │   └── TeachersPage.jsx      # Faculty + teaching clips
│           ├── student/
│           │   ├── StudentLayout.jsx     # Student sidebar (mobile responsive)
│           │   ├── StudentDashboard.jsx  # Score trend, radar, stats, referral CTA
│           │   ├── TakeTest.jsx          # Full test UI with timer + question nav
│           │   ├── StudentTests.jsx      # Available tests list
│           │   ├── StudentResults.jsx    # Historical results + subject breakdown
│           │   ├── StudentAttendance.jsx # Calendar view attendance
│           │   └── StudentReferral.jsx   # Referral code + share + earnings
│           └── parent/
│               ├── ParentLayout.jsx      # Parent portal layout
│               └── ParentDashboard.jsx   # Child tracking: attendance + scores
│
└── docker-compose.yml          # One-command full-stack startup
```

---

## 🚀 Quick Start

### Option 1: Docker (Recommended)
```bash
# Clone and start everything
docker-compose up --build

# Access:
# Frontend: http://localhost:3000
# Backend:  http://localhost:5000
# MongoDB:  localhost:27017
```

### Option 2: Manual Setup
```bash
# 1. Install MongoDB locally or use MongoDB Atlas

# 2. Backend
cd backend
cp .env.example .env
# Edit .env with your MONGO_URI
npm install
npm run dev          # Starts on :5000

# 3. Seed database (in a new terminal)
cd backend
node seed.js

# 4. Frontend
cd frontend
npm install
npm start            # Starts on :3000
```

---

## 🔑 Login Credentials (after seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@edupulse.in | admin123 |
| Teacher | rajesh@edupulse.in | teacher123 |
| Counselor | counselor@edupulse.in | counselor123 |
| Student | aryan@test.com | student123 |

---

## 🌐 URL Routes

### Public Pages
| URL | Description |
|-----|-------------|
| `/` | Main landing page with lead capture |
| `/l/neet-indore-2026` | Hyper-local NEET Indore landing page |
| `/l/jee-vijay-nagar` | Hyper-local JEE landing page |
| `/l/class10-maths-crash` | Crash course landing page |
| `/diagnostic` | Free diagnostic test (pre-admission) |
| `/login` | Role-based login |
| `/register` | Student registration |

### Admin Portal (`/admin/*`)
| URL | Description |
|-----|-------------|
| `/admin` | Dashboard with charts & KPIs |
| `/admin/leads` | Lead CRM (list + kanban view) |
| `/admin/students` | Student management |
| `/admin/batches` | Batch management & fill rates |
| `/admin/tests` | Test creation & management |
| `/admin/attendance` | Attendance marking |
| `/admin/counseling` | Counseling sessions |
| `/admin/teachers` | Teacher profiles & clips |

### Student Portal (`/student/*`)
| URL | Description |
|-----|-------------|
| `/student` | Personal dashboard |
| `/student/tests` | Available tests |
| `/student/tests/:id` | Take a test (timer + navigation) |
| `/student/results` | Test history & analysis |
| `/student/attendance` | Calendar attendance view |
| `/student/referral` | Referral code & earnings |

### Parent Portal (`/parent`)
- Child performance tracking
- Attendance & score history
- WhatsApp alert setup

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion |
| Charts | Chart.js + react-chartjs-2 |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| Auth | JWT (role-based: admin/teacher/counselor/student/parent) |
| Real-time | Socket.io (live lead notifications) |
| Validation | express-validator |
| Security | bcryptjs, rate-limiting |

---

## 🔌 API Endpoints

### Auth
```
POST /api/auth/register/student
POST /api/auth/register/staff
POST /api/auth/login
GET  /api/auth/me
```

### Leads (CRM)
```
POST   /api/leads                    # Public - from landing page
GET    /api/leads                    # Admin/Counselor - with filters
PUT    /api/leads/:id                # Update stage/details
POST   /api/leads/:id/notes          # Add note
POST   /api/leads/:id/convert        # Convert to student
GET    /api/leads/analytics/funnel   # Pipeline analytics
```

### Students
```
GET  /api/students                   # List with search/filter
GET  /api/students/:id               # Single student
GET  /api/students/:id/dashboard     # Full dashboard analytics
PUT  /api/students/:id               # Update student
GET  /api/students/analytics/weak    # Students below 50% avg
```

### Tests
```
POST /api/tests                      # Create test
GET  /api/tests                      # List published tests
GET  /api/tests/:id/start            # Get questions (no answers)
POST /api/tests/:id/submit           # Submit + auto-grade
GET  /api/tests/results/:studentId   # Student result history
```

### Attendance
```
POST /api/attendance                  # Mark attendance
GET  /api/attendance/batch/:batchId   # Batch attendance history
GET  /api/attendance/student/:id      # Student attendance %
```

---

## 🔄 WhatsApp Integration

The system is architected for WhatsApp Business API. Currently simulates triggers — integrate with:
- **Twilio WhatsApp API** (easiest)
- **WhatsApp Business Cloud API** (official)
- **Wati / AiSensy** (India-friendly)

Trigger points already implemented:
- New lead inquiry → instant acknowledgement
- Diagnostic test booked → confirmation
- Class reminder → day before
- Test result ready → with score link
- Attendance absent → parent alert

---

## 📊 Hyper-Local Landing Pages

Create targeted pages by adding to `HyperLocalPage.jsx`:
```js
'your-slug': {
  city: 'Your City',
  exam: 'NEET',
  batch: '2026 Batch',
  tagline: 'Your Tagline',
  promise: 'Your specific promise',
  color: 'from-green-500 to-teal-500',
  icon: '🧬'
}
```

Each page has its own:
- Targeted headline & promise
- Lead capture form pre-filled with exam type
- UTM tracking via `source: 'qr_code'`

---

## 🏆 Competitive Differentiators Built In

1. **Diagnostic before admission** — students take test before joining
2. **Topic-level mastery tracking** — not just overall score
3. **Referral engine** — students earn discounts for referrals
4. **Parent portal** — transparent progress visibility
5. **Hyper-local pages** — city + area + exam targeted
6. **Real-time admin alerts** — new lead via Socket.io
7. **Multi-role auth** — admin/teacher/counselor/student/parent
8. **WhatsApp-first** — automation hooks built in

---

## 📈 Scaling Roadmap

- [ ] Add AI-generated topic recommendations after tests
- [ ] Integrate Razorpay for fee collection
- [ ] Build mobile app (React Native)
- [ ] Add video lecture system
- [ ] Implement parent WhatsApp bot
- [ ] Add bulk SMS/WhatsApp broadcast
- [ ] Build result certificate generator (PDF)
