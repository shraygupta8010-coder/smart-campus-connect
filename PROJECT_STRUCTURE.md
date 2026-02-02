# 📂 Project Structure & File Descriptions

## Complete Backend Architecture

```
smart-campus-connect/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                    ← Database connection pool
│   │   │   └── database.sql             ← Complete schema + sample data
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js       ← User registration & login logic
│   │   │   ├── complaintController.js  ← Complaint CRUD operations
│   │   │   └── studentController.js    ← Student dashboard logic
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.js                  ← JWT verification & role authorization
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js           ← /api/auth endpoints
│   │   │   ├── complaintRoutes.js      ← /api/complaints endpoints
│   │   │   └── studentRoutes.js        ← /api/student endpoints
│   │   │
│   │   ├── utils/
│   │   │   └── auth.js                  ← Password hashing & JWT functions
│   │   │
│   │   └── server.js                    ← Main Express app entry point
│   │
│   ├── package.json                     ← Project dependencies
│   ├── .env                             ← Environment variables (KEEP SECRET!)
│   ├── .gitignore                       ← Files to ignore in git
│   ├── README.md                        ← Backend documentation
│   ├── start.bat                        ← Quick start script (Windows)
│   └── node_modules/                    ← Installed packages (auto-created)
│
├── SETUP_GUIDE.md                       ← Complete setup instructions
├── API_TESTING.md                       ← All test commands & examples
└── README.md (main project)             ← Project overview


```

---

## 📝 File-by-File Breakdown

### 🔐 **src/config/db.js**
- **Purpose**: Create MySQL connection pool
- **What it does**: Connects to database when server starts
- **Key exports**: `pool` object for database queries
- **Status**: ✅ Ready to use

### 🗄️ **src/config/database.sql**
- **Purpose**: Complete database schema + sample data
- **Contains**: 
  - 15+ tables (users, complaints, assignments, events, etc.)
  - Foreign key relationships
  - Sample test data
  - Indexed columns for performance
- **Status**: ✅ Ready to import

### 🔑 **src/controllers/authController.js**
- **Functions**:
  - `register()` - User registration
  - `login()` - User login
  - `getProfile()` - Get current user data
  - `updateProfile()` - Update user info
  - `changePassword()` - Change password
- **Status**: ✅ Production ready

### 📢 **src/controllers/complaintController.js**
- **Functions**:
  - `createComplaint()` - Submit new complaint
  - `getMyComplaints()` - View user's complaints
  - `getAllComplaints()` - Admin: view all
  - `getComplaint()` - Get single complaint
  - `addResponse()` - Admin: add response
  - `updateStatus()` - Admin: change status
  - `deleteComplaint()` - Delete complaint
- **Status**: ✅ Production ready

### 📊 **src/controllers/studentController.js**
- **Functions**:
  - `getDashboard()` - Student dashboard summary
  - `getAttendance()` - Attendance details & stats
  - `getAssignments()` - Assignment list & filtering
  - `getSubjects()` - Enrolled subjects
  - `markNotificationRead()` - Mark notification
- **Status**: ✅ Production ready

### 🛡️ **src/middleware/auth.js**
- **Functions**:
  - `authenticate()` - Verify JWT token
  - `authorize()` - Check user role/permissions
  - `isStudent()`, `isFaculty()`, `isAdmin()` - Role-specific
- **What it does**: Protects routes, enforces permissions
- **Status**: ✅ Production ready

### 🌐 **src/routes/authRoutes.js**
```
POST   /register           - Public
POST   /login              - Public
GET    /profile            - Protected
PUT    /profile            - Protected
PUT    /change-password    - Protected
```

### 🌐 **src/routes/complaintRoutes.js**
```
POST   /                   - Protected (all users)
GET    /my-complaints      - Protected (user's own)
GET    /:id                - Protected
GET    /                   - Admin only (all)
PUT    /:id/response       - Admin only
PUT    /:id/status         - Admin only
DELETE /:id                - Protected (owner/admin)
```

### 🌐 **src/routes/studentRoutes.js**
```
GET    /dashboard          - Student only
GET    /attendance         - Student only
GET    /assignments        - Student only
GET    /subjects           - Student only
PUT    /notifications/:id/read - Student only
```

### 🔧 **src/utils/auth.js**
- **Functions**:
  - `generateToken()` - Create JWT token
  - `verifyToken()` - Verify JWT token
  - `hashPassword()` - Hash with bcrypt
  - `comparePassword()` - Compare passwords
- **Status**: ✅ Production ready

### 🚀 **src/server.js**
- **What it does**: Main Express application
- **Includes**:
  - Middleware setup (CORS, JSON parser)
  - Route registration
  - Error handling
  - Server startup on port 5000
- **Status**: ✅ Ready to run

### 📦 **package.json**
- **Contains**: 
  - Project metadata
  - Dependencies (express, mysql2, bcrypt, jwt, etc.)
  - Dev dependencies (nodemon)
  - Scripts (start, dev)
- **Status**: ✅ Ready to use

### 🔑 **.env**
- **Contains**: Configuration variables
- **Variables**:
  - Database connection details
  - JWT secret
  - Server port
  - Frontend URL
- **⚠️ WARNING**: Keep this file secret! Never commit to git!

### 📖 **README.md (backend)**
- Installation instructions
- Database setup steps
- API documentation
- Testing guide
- Troubleshooting tips

---

## 🔄 Request Flow Example

### 1. User Submits Login Request

```
Client Request:
  POST /api/auth/login
  {
    "email": "student@dronacharya.edu",
    "password": "password123"
  }
        ↓
authRoutes.js
  Calls: authController.login()
        ↓
authController.js
  1. Validate input
  2. Query database: SELECT * FROM users WHERE email = ?
  3. Compare hashed password
  4. Generate JWT token
  5. Return token
        ↓
Response to Client:
  {
    "token": "eyJhbGciOi...",
    "user": {...}
  }
```

### 2. Protected Route Access

```
Client Request:
  GET /api/student/dashboard
  Header: Authorization: Bearer {token}
        ↓
studentRoutes.js
  Calls: authenticate middleware
        ↓
middleware/auth.js - authenticate()
  1. Extract token from header
  2. Call verifyToken(token)
  3. Verify signature & expiration
  4. Attach user data to req.user
  5. Call next()
        ↓
middleware/auth.js - authorize('student')
  1. Check req.user.role
  2. Verify user is 'student'
  3. Allow access or deny
        ↓
studentController.js - getDashboard()
  1. Query database for dashboard data
  2. Format response
  3. Send data to client
        ↓
Response to Client:
  {
    "student": {...},
    "attendance": {...},
    "pendingAssignments": {...},
    ...
  }
```

---

## 🗄️ Database Relationships

```
users (Main table)
├── 1 → Many: complaints
├── 1 → Many: attendance
├── 1 → Many: assignments (as faculty_id)
├── 1 → Many: assignment_submissions (as student_id)
├── 1 → Many: events
├── 1 → Many: documents
├── 1 → Many: reviews
├── 1 → Many: event_registrations
├── 1 → Many: club_memberships
├── 1 → One: alumni (optional)
└── 1 → Many: mentorships (both mentor & mentee)

subjects
├── 1 → Many: attendance
├── 1 → Many: assignments
└── Belongs to: users (faculty_id)

complaints
├── Belongs to: users (user_id)
└── Assigned to: users (assigned_to)

assignments
├── Belongs to: subjects
├── Belongs to: users (faculty)
└── 1 → Many: assignment_submissions

assignment_submissions
├── Belongs to: assignments
└── Belongs to: users (student_id)

events
├── Belongs to: users (organizer_id)
└── 1 → Many: event_registrations

event_registrations
├── Belongs to: events
└── Belongs to: users

clubs
├── Belongs to: users (president_id)
└── 1 → Many: club_memberships

club_memberships
├── Belongs to: clubs
└── Belongs to: users

documents
├── Belongs to: users

reviews
├── Belongs to: users
└── References: target_id (polymorphic)

notifications
├── Belongs to: users

alumni
└── Belongs to: users (1:1)

mentorships
├── Belongs to: users (mentor_id)
└── Belongs to: users (mentee_id)
```

---

## 🚀 Startup Sequence

1. **Node.js loads server.js**
2. **Dotenv loads .env variables**
3. **Express app created**
4. **Middleware registered** (CORS, JSON parser)
5. **Routes registered** (auth, complaints, student)
6. **Database pool created** (src/config/db.js)
   - Connects to MySQL
   - Tests connection
7. **Server starts listening** on port 5000
8. **Console shows startup message**

---

## ✅ What You Have Now

- ✅ Complete backend architecture
- ✅ Database schema (15+ tables)
- ✅ User authentication (register/login/JWT)
- ✅ Role-based access control
- ✅ Complaint management system
- ✅ Student dashboard
- ✅ Attendance tracking
- ✅ Assignment management
- ✅ Error handling
- ✅ Sample data included
- ✅ API documentation
- ✅ Testing guide

---

## 🎯 Ready for Phase 2

After testing Phase 1, you can add:

1. **Events & Clubs APIs**
2. **Document Vault APIs**
3. **Faculty Dashboard**
4. **Review System**
5. **Admin Dashboard**
6. **File Upload/Download**

---

**Status**: ✅ PHASE 1 COMPLETE

Your backend is production-ready!
