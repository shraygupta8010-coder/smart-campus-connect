# 📐 Architecture & Flow Diagrams

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (Phase 2)                        │
│              HTML/CSS/JavaScript + Tailwind CSS                  │
│            (http://localhost:3000 - Will be built)              │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTP Requests
                           │ (axios/fetch)
                           ↓
┌──────────────────────────────────────────────────────────────────┐
│                    BACKEND API (Running Now)                      │
│                  Node.js + Express.js Server                      │
│                    (http://localhost:5000)                        │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    Express Server                        │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │           Routes & Controllers                    │   │   │
│  │  │  ├─ /api/auth      (register, login, profile)   │   │   │
│  │  │  ├─ /api/complaints (CRUD operations)           │   │   │
│  │  │  └─ /api/student    (dashboard, attendance)     │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │         Middleware Layer                         │   │   │
│  │  │  ├─ authenticate() → Verify JWT token           │   │   │
│  │  │  ├─ authorize()   → Check user role             │   │   │
│  │  │  └─ errorHandler  → Catch errors                │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │          Utilities & Helpers                     │   │   │
│  │  │  ├─ generateToken()  → Create JWT               │   │   │
│  │  │  ├─ hashPassword()   → Bcrypt hashing           │   │   │
│  │  │  └─ validateInput()  → Input validation          │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
└──────────────────────┬───────────────────────────────────────────┘
                       │ SQL Queries
                       │ (mysql2/promise)
                       ↓
┌──────────────────────────────────────────────────────────────────┐
│                      MySQL Database                               │
│              (Running on localhost:3306)                          │
│                                                                   │
│  ┌─ users              (Authentication & User profiles)          │
│  ├─ complaints         (Anonymous complaint system)              │
│  ├─ attendance         (Class attendance records)                │
│  ├─ assignments        (Assignment details)                      │
│  ├─ assignment_submissions (Grades & feedback)                  │
│  ├─ events             (Campus events)                           │
│  ├─ event_registrations (Event signups)                         │
│  ├─ clubs              (Student clubs)                           │
│  ├─ club_memberships   (Club members)                           │
│  ├─ documents          (Digital document vault)                 │
│  ├─ reviews            (Campus ratings & feedback)              │
│  ├─ subjects           (Course subjects)                         │
│  ├─ notifications      (User notifications)                      │
│  ├─ alumni             (Alumni profiles)                         │
│  └─ mentorships        (Mentorship relationships)               │
│                                                                   │
│  Total Tables: 15+ with relationships                            │
└──────────────────────────────────────────────────────────────────┘
```

---

## Authentication Flow

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       │ 1. POST /api/auth/register
       │    {email, password, name, role}
       ↓
┌──────────────────────┐
│ Register Endpoint    │
│ (authController)     │
│                      │
│ 1. Validate input    │
│ 2. Check email exist │
│ 3. Hash password     │
│ 4. Save to database  │
└──────┬───────────────┘
       │
       ↓
┌──────────────────────┐
│ Generate JWT Token   │
│ {userId, role,exp}   │
└──────┬───────────────┘
       │
       │ Return token
       ↓
┌─────────────────────────────┐
│ Client Stores Token         │
│ (localStorage/sessionStorage)│
└──────────┬──────────────────┘
           │
           │ 2. Use token for API requests
           │    Header: Authorization: Bearer {token}
           ↓
┌──────────────────────────┐
│ Protected Route Request  │
│ (any /api endpoint)      │
└──────┬───────────────────┘
       │
       ↓
┌──────────────────────────┐
│ Middleware: authenticate │
│ 1. Extract token         │
│ 2. Verify signature      │
│ 3. Check expiration      │
│ 4. Attach user to req    │
└──────┬───────────────────┘
       │
       ↓ Valid token?
      / \
     /   \
    YES   NO
   /       \
  ↓         ↓
Allow   Reject (401)
Continue  Return error
  │
  ↓
Process
Request
```

---

## API Request Lifecycle

```
┌─────────────────────┐
│  API Request        │
│ POST /api/complaints│
└──────┬──────────────┘
       │
       ↓
┌──────────────────────┐
│ Express Router       │
│ (routes/complaints.js)
└──────┬───────────────┘
       │
       ↓
┌──────────────────────────────┐
│ Middleware: authenticate     │
│ ✓ Verify token               │
│ ✓ Attach user to request     │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│ Middleware: authorize()      │
│ ✓ Check user role            │
│ ✓ Verify permissions         │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ Controller: createComplaint()    │
│ ✓ Validate request body          │
│ ✓ Sanitize inputs                │
│ ✓ Prepare data                   │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ Database Query                   │
│ INSERT INTO complaints (...)     │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ MySQL Response                   │
│ ✓ Insert successful              │
│ ✓ Return insertId                │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ Format Response                  │
│ {                                │
│   "message": "Success",          │
│   "complaint_id": 123            │
│ }                                │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ Return to Client                 │
│ Status: 201 Created              │
│ Headers: {...}                   │
│ Body: JSON response              │
└──────────────────────────────────┘
```

---

## Role-Based Access Control

```
┌─────────────────────────────┐
│   User Logged In            │
│   with role: 'student'      │
└──────────┬──────────────────┘
           │
           │ Token contains: {userId, role}
           ↓
    ┌──────────────────┐
    │ Route: /api/xyz  │
    └──────┬───────────┘
           │
           ↓
    ┌────────────────────────────────┐
    │ Check: authorize('student')    │
    │                                │
    │ Is role === 'student'?         │
    └────┬──────────────────────┬────┘
         │                      │
        YES                    NO
         │                      │
         ↓                      ↓
    ✓ Allow              ✗ Deny (403)
    Continue             Return error
     to next
```

---

## Database Schema Relationships

```
users (parent table)
│
├──→ complaints (many)
│    ├─ user_id (who submitted)
│    └─ assigned_to (which admin)
│
├──→ attendance (many)
│    └─ tracks present/absent/leave
│
├──→ assignments (many - as faculty)
│    └─ created by faculty members
│
├──→ assignment_submissions (many - as student)
│    └─ submitted by students
│
├──→ documents (many)
│    └─ digital vault for user
│
├──→ events (many - as organizer)
│    └─ created/organized by users
│
├──→ event_registrations (many)
│    └─ user registered for events
│
├──→ reviews (many)
│    └─ user wrote reviews
│
├──→ club_memberships (many)
│    └─ user is member of clubs
│
├──→ alumni (one-to-one)
│    └─ alumni profile (optional)
│
├──→ mentorships (many - both sides)
│    ├─ as mentor
│    └─ as mentee
│
└──→ notifications (many)
     └─ notifications for user

subjects
├──→ attendance (many)
│    └─ tracks per subject
├──→ assignments (many)
│    └─ assignments per subject
└──→ users (one - faculty)
     └─ faculty teaching subject

clubs
├──→ users (one - president)
│    └─ club president
└──→ club_memberships (many)
     └─ club members
```

---

## File Structure Hierarchy

```
src/
│
├── server.js
│   └─ Main Express app
│      Imports all routes & middleware
│
├── config/
│   ├─ db.js (Database connection)
│   └─ database.sql (Schema & data)
│
├── controllers/
│   ├─ authController.js
│   │  └─ Handles: register, login, profile
│   ├─ complaintController.js
│   │  └─ Handles: CRUD for complaints
│   └─ studentController.js
│      └─ Handles: dashboard, attendance, assignments
│
├── middleware/
│   └─ auth.js
│      └─ authenticate() & authorize()
│
├── routes/
│   ├─ authRoutes.js
│   │  └─ Routes to auth endpoints
│   ├─ complaintRoutes.js
│   │  └─ Routes to complaint endpoints
│   └─ studentRoutes.js
│      └─ Routes to student endpoints
│
└── utils/
    └─ auth.js
       └─ JWT & bcrypt functions
```

---

## Data Flow: Student Submitting Complaint

```
┌──────────────────────────────────────┐
│ Student uses app                     │
│ Fills complaint form                 │
│ Clicks "Submit"                      │
└──────┬───────────────────────────────┘
       │ Frontend sends POST request
       │ /api/complaints
       │ Body: {category, subject, description, priority}
       │ Header: Authorization: Bearer {token}
       ↓
┌──────────────────────────────┐
│ Server receives request      │
│ Express routes to            │
│ complaintRoutes.js           │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│ Middleware: authenticate()   │
│ Verify JWT token            │
│ req.user = {userId, role}   │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│ Middleware: authorize()      │
│ Allow all authenticated      │
│ users                        │
└──────┬───────────────────────┘
       │
       ↓
┌───────────────────────────────────┐
│ Controller: createComplaint()     │
│ 1. Validate input                 │
│ 2. Extract userId from req.user   │
│ 3. Prepare SQL query              │
└──────┬────────────────────────────┘
       │
       ↓
┌───────────────────────────────────┐
│ Database Query                    │
│ INSERT INTO complaints            │
│ (user_id, category, subject,      │
│  description, priority, status)   │
│ VALUES (7, 'academic', ...)       │
└──────┬────────────────────────────┘
       │
       ↓
┌───────────────────────────────────┐
│ MySQL Executes Query              │
│ ✓ Inserts new record              │
│ ✓ Returns insertId: 42            │
└──────┬────────────────────────────┘
       │
       ↓
┌───────────────────────────────────┐
│ Format Response                   │
│ {                                 │
│   message: "submitted",           │
│   complaint_id: 42                │
│ }                                 │
└──────┬────────────────────────────┘
       │
       ↓
┌───────────────────────────────────┐
│ Send to Client                    │
│ Status: 201 Created               │
└──────┬────────────────────────────┘
       │
       ↓
┌───────────────────────────────────┐
│ Frontend Receives Response         │
│ Shows success message              │
│ Refreshes complaint list           │
│ Student sees their complaint       │
└───────────────────────────────────┘
```

---

## Admin Resolving Complaint

```
┌──────────────────────────┐
│ Admin logs in            │
│ role = 'admin'           │
└──────┬───────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ Admin views all complaints       │
│ GET /api/complaints              │
│ (Admin only - role check here)   │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ Admin sees complaint from         │
│ Complaint ID: 42                  │
│ Status: pending                   │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ Admin writes response &           │
│ clicks "Resolve"                  │
│ Sends:                            │
│ PUT /api/complaints/42/response   │
│ {                                 │
│   admin_response: "We will...",   │
│   status: "resolved"              │
│ }                                 │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ Server: addResponse()             │
│ Middleware checks admin role      │
│ Updates database:                 │
│ UPDATE complaints SET             │
│ admin_response = "...",           │
│ status = "resolved"               │
│ resolved_at = NOW()               │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│ Student can now see:              │
│ ✓ Admin response                  │
│ ✓ Status changed to "resolved"    │
│ ✓ When it was resolved            │
└──────────────────────────────────┘
```

---

**These diagrams show how all the pieces fit together!** 🎯

For detailed code, check the individual files in `src/` directory.
