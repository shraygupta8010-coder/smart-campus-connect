# ⚡ QUICK REFERENCE - Smart Campus Connect Backend

## 🎯 5-Minute Quick Start

```bash
# 1. Navigate to backend folder
cd backend

# 2. Install dependencies (first time only)
npm install

# 3. Update .env with your MySQL password
# Open backend/.env and change:
# DB_PASSWORD=YOUR_PASSWORD_HERE

# 4. Create database (first time only)
mysql -u root -p smart_campus_connect < src/config/database.sql

# 5. Start server
npm run dev

# 6. Test in browser
# Open: http://localhost:5000/health
```

✅ **Done!** Server is running.

---

## 🔑 Sample Credentials

| Email | Password | Role |
|-------|----------|------|
| student1@dronacharya.edu | password123 | Student |
| admin@dronacharya.edu | password123 | Admin |
| faculty1@dronacharya.edu | password123 | Faculty |

---

## 📡 Most Important API Endpoints

```bash
# Register
POST /api/auth/register

# Login (Get TOKEN from response)
POST /api/auth/login

# Get Profile (Use TOKEN)
GET /api/auth/profile
Header: Authorization: Bearer {TOKEN}

# Submit Complaint
POST /api/complaints
Header: Authorization: Bearer {TOKEN}

# View My Complaints
GET /api/complaints/my-complaints
Header: Authorization: Bearer {TOKEN}

# Student Dashboard
GET /api/student/dashboard
Header: Authorization: Bearer {TOKEN}

# Health Check
GET /health
```

---

## 📂 Key Files to Know

| File | Purpose |
|------|---------|
| `src/server.js` | Main Express app |
| `src/config/db.js` | Database connection |
| `src/controllers/*` | Business logic |
| `src/routes/*` | API endpoints |
| `src/middleware/auth.js` | JWT & role check |
| `.env` | Configuration (SECRET!) |
| `package.json` | Dependencies |

---

## 🚨 Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| Cannot find module | `npm install` |
| Cannot connect to database | Check MySQL running, update .env |
| Port 5000 in use | Kill process or change PORT in .env |
| Invalid token error | Include full token with `Bearer` prefix |

---

## 💾 Database Tables Created

1. `users` - All users
2. `complaints` - Anonymous complaints
3. `attendance` - Class attendance
4. `assignments` - Assignments
5. `assignment_submissions` - Student submissions
6. `events` - Campus events
7. `event_registrations` - Event signups
8. `clubs` - Student clubs
9. `club_memberships` - Club members
10. `documents` - Digital vault
11. `reviews` - Feedback/ratings
12. `subjects` - Courses
13. `notifications` - User notifications
14. `alumni` - Alumni profiles
15. `mentorships` - Mentorship relationships

---

## 🔄 Request → Response Flow

```
Client Request
    ↓
Route (src/routes/*)
    ↓
Middleware (authenticate, authorize)
    ↓
Controller (src/controllers/*)
    ↓
Database Query (src/config/db.js)
    ↓
Response JSON
    ↓
Client Receives Data
```

---

## 🧪 Quick Test Commands

```bash
# Health check
curl http://localhost:5000/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@dronacharya.edu","password":"pass","name":"Test","role":"student"}'

# Login (saves token)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student1@dronacharya.edu","password":"password123"}'

# Get profile (use token from login)
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer {TOKEN_HERE}"
```

---

## 📊 Project Status

✅ Phase 1: Project Foundation - **COMPLETE**
- Database schema created
- Authentication implemented
- Role-based access control
- Complaint system
- Student dashboard
- API documentation

⏳ Phase 2: Coming Soon
- Events & Clubs
- Document Vault
- Faculty Dashboard
- Review System

---

## 🎓 What You Have

- Complete backend architecture
- Production-ready code
- 15+ database tables with relationships
- JWT authentication
- Role-based authorization
- Error handling
- Sample data included
- Full API documentation
- Testing guide

---

## 📚 Documentation Files

| File | Contains |
|------|----------|
| `README.md` | Backend setup & API docs |
| `SETUP_GUIDE.md` | Detailed installation steps |
| `API_TESTING.md` | All test commands |
| `PROJECT_STRUCTURE.md` | File descriptions & architecture |
| `QUICK_REFERENCE.md` | This file (quick lookup) |

---

## 🔐 Security Features

✅ Passwords hashed with bcryptjs
✅ JWT token authentication
✅ Role-based access control
✅ Input validation
✅ CORS enabled
✅ SQL injection prevention (parameterized queries)

---

## 🚀 Next Steps

1. ✅ Backend running
2. ⏳ Test all endpoints
3. ⏳ Build events/clubs APIs
4. ⏳ Create frontend (HTML/CSS/JS)
5. ⏳ Deploy to Render + Railway + Vercel

---

## 💡 Pro Tips

1. **Always use Authorization header**: `Bearer {token}`
2. **Save tokens from login response**: Use for API calls
3. **Check error messages**: They tell you what's wrong
4. **Test with sample accounts**: No need to register
5. **Read the full README.md**: Has more details
6. **Use Postman**: Easier than curl for repeated testing

---

## 📞 Need Help?

Check these in order:
1. Error message in terminal
2. `README.md` in backend folder
3. `SETUP_GUIDE.md` for installation
4. `API_TESTING.md` for test commands
5. Verify MySQL is running
6. Check `.env` credentials

---

## ✨ You're All Set!

Everything is ready to go. Just:
1. Install dependencies: `npm install`
2. Update `.env` with your MySQL password
3. Create database: `mysql -u root -p smart_campus_connect < src/config/database.sql`
4. Start server: `npm run dev`
5. Test endpoints using curl or Postman

**Happy coding! 🎉**

Built for **Dronacharya Group of Institutions**
