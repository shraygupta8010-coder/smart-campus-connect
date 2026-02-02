# 🚀 SMART CAMPUS CONNECT - COMPLETE BACKEND SETUP GUIDE

## Phase 1: Project Foundation ✅ COMPLETED

This guide walks you through **every single step** to get your backend running locally.

---

## 📂 PROJECT STRUCTURE CREATED

```
smart-campus-connect/
└── backend/
    ├── src/
    │   ├── config/
    │   │   ├── db.js                 (Database connection)
    │   │   └── database.sql          (Database schema)
    │   ├── controllers/
    │   │   ├── authController.js    (Auth logic)
    │   │   ├── complaintController.js (Complaint logic)
    │   │   └── studentController.js  (Dashboard logic)
    │   ├── middleware/
    │   │   └── auth.js               (JWT & role-based auth)
    │   ├── routes/
    │   │   ├── authRoutes.js        (Auth endpoints)
    │   │   ├── complaintRoutes.js   (Complaint endpoints)
    │   │   └── studentRoutes.js     (Student endpoints)
    │   ├── utils/
    │   │   └── auth.js               (Auth utilities)
    │   └── server.js                 (Express app)
    ├── package.json                  (Dependencies)
    ├── .env                          (Configuration)
    ├── .gitignore                    (Git ignore)
    ├── README.md                     (Documentation)
    └── start.bat                     (Quick start script)
```

---

## ⚡ QUICK START (5 minutes)

### For the Impatient! 😄

1. **Open Terminal/PowerShell** in VS Code
2. **Navigate to backend folder:**
   ```bash
   cd c:\Users\Shray Gupta\smart-campus-connect\backend
   ```

3. **Double-click `start.bat`** (Windows)
   OR
   ```bash
   npm run dev
   ```

4. **Verify in browser:** `http://localhost:5000/health`

✅ **Done!** Skip to [Testing](#-testing-the-apis) section

---

## 📖 DETAILED SETUP (For First Time)

### **STEP 1: Install Node.js**

1. Download Node.js from: https://nodejs.org/ (LTS version)
2. Run the installer
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

---

### **STEP 2: Install MySQL**

1. Download MySQL from: https://dev.mysql.com/downloads/mysql/
2. Run the installer
3. During setup, remember your password
4. Verify installation:
   ```bash
   mysql --version
   ```

---

### **STEP 3: Create MySQL Database**

**Option A: Using MySQL Workbench (Easy)**
1. Open MySQL Workbench
2. Click "+" to create new connection
3. Test connection, then click "OK"
4. Open SQL editor
5. Copy entire content from `src/config/database.sql`
6. Paste and execute

**Option B: Using Command Line (Recommended)**

```bash
# Login to MySQL
mysql -u root -p

# Enter password when prompted

# In MySQL terminal, copy and paste entire database.sql content
# OR use this shortcut:
```

```bash
# In your terminal (not MySQL):
mysql -u root -p smart_campus_connect < src/config/database.sql
```

**Verify Database Created:**
```bash
mysql -u root -p
USE smart_campus_connect;
SHOW TABLES;
```

You should see ~15 tables created ✅

---

### **STEP 4: Update Environment Variables**

1. Open `backend/.env` file
2. Update these lines with YOUR values:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE  ← UPDATE THIS!
DB_NAME=smart_campus_connect
DB_PORT=3306

PORT=5000
NODE_ENV=development

JWT_SECRET=your_jwt_secret_12345
JWT_EXPIRE=7d

FRONTEND_URL=http://localhost:3000
```

**Save the file!**

---

### **STEP 5: Install Node Dependencies**

Open terminal in VS Code and run:

```bash
cd backend
npm install
```

Wait for installation to complete (~2 minutes)

**Expected output at end:**
```
added XXX packages in XXXs
```

---

### **STEP 6: Start the Server**

```bash
npm run dev
```

**Expected output:**
```
╔═══════════════════════════════════════════╗
║   Smart Campus Connect Backend Running    ║
║   College: Dronacharya Group              ║
║   Server: http://localhost:5000           ║
╚═══════════════════════════════════════════╝

✅ MySQL Database Connected Successfully
```

🎉 **Backend is running!**

---

## 🧪 Testing the APIs

### **Test 1: Health Check**

```bash
curl http://localhost:5000/health
```

**Expected response:**
```json
{
  "message": "Smart Campus Connect API is running",
  "timestamp": "2024-02-02T10:30:00.000Z"
}
```

---

### **Test 2: Register New User**

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@dronacharya.edu",
    "password": "password123",
    "name": "Test Student",
    "role": "student",
    "dept": "CSE",
    "year": 3,
    "section": "A"
  }'
```

**Expected response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 7,
    "email": "testuser@dronacharya.edu",
    "name": "Test Student",
    "role": "student"
  }
}
```

✅ **Copy the token value!**

---

### **Test 3: Login**

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@dronacharya.edu",
    "password": "password123"
  }'
```

**Expected response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 7,
    "email": "testuser@dronacharya.edu",
    "name": "Test Student",
    "role": "student"
  }
}
```

---

### **Test 4: Get Profile (Protected Route)**

```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Replace `YOUR_TOKEN_HERE` with token from login response above.

**Expected response:**
```json
{
  "user": {
    "id": 7,
    "email": "testuser@dronacharya.edu",
    "name": "Test Student",
    "role": "student",
    "dept": "CSE",
    "year": 3,
    "section": "A"
  }
}
```

---

### **Test 5: Submit Complaint**

```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "category": "academic",
    "subject": "Assignment deadline too tight",
    "description": "The assignment given on Monday is due on Wednesday",
    "priority": "high"
  }'
```

**Expected response:**
```json
{
  "message": "Complaint submitted successfully",
  "complaint_id": 4
}
```

---

### **Test 6: View My Complaints**

```bash
curl -X GET http://localhost:5000/api/complaints/my-complaints \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected response:**
```json
{
  "total": 1,
  "complaints": [
    {
      "id": 4,
      "user_id": 7,
      "category": "academic",
      "subject": "Assignment deadline too tight",
      "description": "...",
      "status": "pending",
      "priority": "high",
      "created_at": "2024-02-02T10:35:00.000Z"
    }
  ]
}
```

---

### **Test 7: Get Student Dashboard**

```bash
curl -X GET http://localhost:5000/api/student/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected response:**
```json
{
  "student": {
    "id": 7,
    "name": "Test Student",
    "email": "testuser@dronacharya.edu",
    "dept": "CSE",
    "year": 3,
    "section": "A"
  },
  "attendance": {
    "total": 30,
    "present": 25,
    "percentage": 83.33
  },
  "pendingAssignments": {
    "count": 3,
    "assignments": [...]
  },
  "recentGrades": {...},
  "complaints": {...},
  "upcomingEvents": {...},
  "notifications": {...}
}
```

---

## 🆘 Troubleshooting

### ❌ Error: "Cannot find module 'express'"
**Solution:**
```bash
npm install
```

### ❌ Error: "Connection refused (database)"
**Solutions:**
1. Check if MySQL is running (Windows Services)
2. Verify credentials in `.env`
3. Ensure database is created:
   ```bash
   mysql -u root -p
   SHOW DATABASES;
   ```

### ❌ Error: "Port 5000 already in use"
**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID YOUR_PID /F

# Or change PORT in .env
```

### ❌ Error: "Invalid token"
**Solution:** Make sure token format is correct:
```
Authorization: Bearer {your_token_here}
```

---

## 📚 API Endpoints Summary

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/api/auth/register` | Register user | ❌ No |
| POST | `/api/auth/login` | Login user | ❌ No |
| GET | `/api/auth/profile` | Get profile | ✅ Yes |
| PUT | `/api/auth/profile` | Update profile | ✅ Yes |
| POST | `/api/complaints` | Submit complaint | ✅ Yes |
| GET | `/api/complaints/my-complaints` | View my complaints | ✅ Yes |
| GET | `/api/student/dashboard` | Dashboard data | ✅ Yes (Student) |
| GET | `/api/student/attendance` | Attendance details | ✅ Yes (Student) |
| GET | `/api/health` | Health check | ❌ No |

---

## 🔑 Sample Login Credentials

Use these to test without registering new users:

```
Email: student1@dronacharya.edu
Password: password123
Role: Student

Email: admin@dronacharya.edu  
Password: password123
Role: Admin

Email: faculty1@dronacharya.edu
Password: password123
Role: Faculty
```

---

## 📊 Database Tables Created

1. **users** - All users (students, faculty, admin, alumni, visitors)
2. **complaints** - Anonymous complaints with status tracking
3. **attendance** - Class attendance records
4. **assignments** - Assignment details
5. **assignment_submissions** - Student submissions & grades
6. **events** - Campus events
7. **event_registrations** - Event registrations
8. **clubs** - Student clubs
9. **club_memberships** - Club membership tracking
10. **documents** - Digital document vault
11. **reviews** - Campus feedback/ratings
12. **subjects** - Course subjects
13. **notifications** - User notifications
14. **alumni** - Alumni profiles
15. **mentorships** - Mentorship relationships

---

## 🎯 What's Next?

After Phase 1, you'll build:

**Phase 2 (2-3 days):**
- Events & Clubs Management APIs
- Document Vault APIs
- Faculty Dashboard
- Review System APIs

**Phase 3 (2 days):**
- Admin Dashboard
- User Management
- Analytics & Reports
- Virtual Campus Tour

**Phase 4 (1 day):**
- Frontend (HTML/CSS/JS)
- Deployment to Render + Railway + Vercel
- Testing & Optimization

---

## 💡 Tips for Success

1. **Commit regularly**: `git add . && git commit -m "message"`
2. **Test each endpoint**: Use Postman or curl
3. **Read error messages**: They're helpful!
4. **Check logs**: Terminal shows what's happening
5. **Keep .env safe**: Never commit sensitive data
6. **Use sample data**: Already loaded in database

---

## 📞 Need Help?

- Check README.md in backend folder
- Look at error message in terminal
- Verify MySQL is running
- Check .env credentials are correct
- Ensure port 5000 is available

---

## ✨ You're All Set! 🎉

Your backend is production-ready with:
- ✅ JWT Authentication
- ✅ Role-Based Access Control
- ✅ Database Integration
- ✅ Error Handling
- ✅ CORS Configuration
- ✅ Complete API Documentation

**Built for Dronacharya Group of Institutions**

Good luck with your college project! 🎓
