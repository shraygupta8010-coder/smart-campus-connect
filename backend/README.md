# Smart Campus Connect - Backend Setup Guide

## 🎓 Welcome to Smart Campus Connect!
**Smart Campus Connect** is a comprehensive campus management system developed for **Dronacharya Group of Institutions**. This backend provides all core functionality for students, faculty, administration, alumni, and visitors.

---

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Database Setup](#database-setup)
4. [Environment Configuration](#environment-configuration)
5. [Starting the Server](#starting-the-server)
6. [API Endpoints](#api-endpoints)
7. [Testing the APIs](#testing-the-apis)

---

## ✅ Prerequisites

Make sure you have the following installed on your machine:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- **Git** (optional but recommended)
- **Postman** or any API testing tool (for testing endpoints)

**Verify Installation:**
```bash
node --version
npm --version
mysql --version
```

---

## 🚀 Installation Steps

### Step 1: Navigate to Backend Folder
```bash
cd c:\Users\Shray Gupta\smart-campus-connect\backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages:
- **express**: Web framework
- **mysql2**: MySQL database driver
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-Origin Resource Sharing
- **dotenv**: Environment variable management
- **multer**: File upload handling
- **cloudinary**: Image/file storage
- **validator**: Input validation
- **nodemon**: Auto-reload during development

---

## 🗄️ Database Setup

### Step 1: Start MySQL Server
```bash
# Windows
# MySQL should auto-start, or use:
mysql --version

# If MySQL isn't running, start it from Services or command line
```

### Step 2: Open MySQL Command Line
```bash
mysql -u root -p
```
**Enter password when prompted** (Usually blank for new installations)

### Step 3: Create Database and Import Schema
Copy and paste the entire content from `src/config/database.sql` into MySQL terminal:

```sql
-- Copy entire database.sql content here and paste
```

**Or use this command if you prefer:**
```bash
mysql -u root -p smart_campus_connect < src/config/database.sql
```

### Step 4: Verify Database Creation
```sql
USE smart_campus_connect;
SHOW TABLES;
```

You should see 15+ tables created.

---

## 🔐 Environment Configuration

### Update `.env` File

Edit `backend/.env` and update the following:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here  # ← UPDATE THIS
DB_NAME=smart_campus_connect
DB_PORT=3306

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Secret - CHANGE THIS IN PRODUCTION
JWT_SECRET=your_jwt_secret_key_change_this_12345
JWT_EXPIRE=7d

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Cloudinary (Optional - for file uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**⚠️ Important**: Replace `your_mysql_password_here` with your actual MySQL password!

---

## ▶️ Starting the Server

### Option 1: Development Mode (with auto-reload)
```bash
npm run dev
```

### Option 2: Production Mode
```bash
npm start
```

**Expected Output:**
```
╔═══════════════════════════════════════════╗
║   Smart Campus Connect Backend Running    ║
║   College: Dronacharya Group              ║
║   Server: http://localhost:5000           ║
╚═══════════════════════════════════════════╝
```

✅ **Server is ready!** You should see:
- `✅ MySQL Database Connected Successfully`
- Server listening on `http://localhost:5000`

---

## 📡 API Endpoints

### Authentication Endpoints
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - Login user
GET    /api/auth/profile           - Get user profile (Protected)
PUT    /api/auth/profile           - Update profile (Protected)
PUT    /api/auth/change-password   - Change password (Protected)
```

### Complaint Management Endpoints
```
POST   /api/complaints              - Submit complaint (Protected)
GET    /api/complaints/my-complaints - Get my complaints (Protected)
GET    /api/complaints/:id          - Get single complaint (Protected)
GET    /api/complaints              - Get all complaints (Admin only)
PUT    /api/complaints/:id/response - Add admin response (Admin only)
PUT    /api/complaints/:id/status   - Update status (Admin only)
DELETE /api/complaints/:id          - Delete complaint (Protected)
```

### Student Dashboard Endpoints
```
GET    /api/student/dashboard      - Get dashboard data (Student)
GET    /api/student/attendance     - Get attendance details (Student)
GET    /api/student/assignments    - Get assignments (Student)
GET    /api/student/subjects       - Get enrolled subjects (Student)
PUT    /api/student/notifications/:id/read - Mark notification as read
```

### Health Check
```
GET    /health                      - Server health check
GET    /api                         - API info
```

---

## 🧪 Testing the APIs

### 1. Test Server Health
```bash
curl http://localhost:5000/health
```

### 2. Register a New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@example.com",
    "password": "password123",
    "name": "John Doe",
    "role": "student",
    "dept": "CSE",
    "year": 3,
    "section": "A"
  }'
```

### 3. Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@example.com",
    "password": "password123"
  }'
```

**You'll receive a JWT token. Copy this!**

### 4. Get Profile (Using Token)
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### 5. Submit a Complaint
```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{
    "category": "academic",
    "subject": "Coursework Issue",
    "description": "Need help with assignment",
    "priority": "medium"
  }'
```

### Using Postman (Easier!)

1. **Import Collection**: Create a new Postman collection
2. **Add Requests**: Copy the endpoints above
3. **Add Authorization Header**: Set `Authorization: Bearer {token}` for protected routes
4. **Test Each Endpoint**

---

## 📊 Sample Test Data

**Default Login Credentials:**

```
Email: student1@dronacharya.edu
Password: password123
```

```
Email: admin@dronacharya.edu
Password: password123
```

All sample users are already in the database!

---

## 🐛 Troubleshooting

### Issue: "Cannot find module"
**Solution**: Run `npm install` again
```bash
npm install
```

### Issue: "Connection refused" (Database)
**Solution**: 
1. Check if MySQL is running
2. Verify credentials in `.env`
3. Make sure database is created

```bash
mysql -u root -p
SHOW DATABASES;
```

### Issue: "Port 5000 already in use"
**Solution**: Kill the process or change port in `.env`
```bash
# Find process on port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual number)
taskkill /PID YOUR_PID /F

# Or change PORT in .env to 5001
```

### Issue: "Invalid token" during API calls
**Solution**: Make sure you're using the correct token format
```
Authorization: Bearer {token}
```

---

## 📱 Next Steps (Phase 2)

After backend is working, you'll build:

1. **Events & Clubs Management** 
2. **Document Vault System**
3. **Faculty Dashboard**
4. **Admin Dashboard**
5. **Frontend Interface** (HTML/CSS/JavaScript with Tailwind CSS)

---

## 📞 Support & Resources

- **Node.js Docs**: https://nodejs.org/docs/
- **Express.js Docs**: https://expressjs.com/
- **MySQL Docs**: https://dev.mysql.com/doc/
- **JWT Guide**: https://jwt.io/

---

## 📝 Notes

- All passwords in sample data are hashed using bcryptjs
- JWT tokens expire in 7 days by default
- Database uses timezone-aware timestamps
- CORS is enabled for frontend on localhost:3000

---

## ✨ Features Completed

✅ User Authentication (Register/Login/JWT)
✅ Role-Based Access Control
✅ Complaint Management System
✅ Student Dashboard
✅ Attendance Tracking
✅ Assignment Management
✅ Notification System
✅ Database Schema (15+ tables)
✅ Error Handling
✅ CORS Configuration

---

**Good Luck with your college project! 🎓**

Built for **Dronacharya Group of Institutions**
