# Smart Campus Connect - API Testing Guide

## 🧪 Complete Test Cases for All Endpoints

This file contains all curl commands to test every endpoint.

---

## 1️⃣ AUTHENTICATION ENDPOINTS

### Register New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newstudent@dronacharya.edu",
    "password": "password123",
    "name": "New Student",
    "role": "student",
    "dept": "CSE",
    "year": 3,
    "section": "A"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student1@dronacharya.edu",
    "password": "password123"
  }'
```

**Save the token from response for other requests!**

### Get Profile (Protected)
```bash
# Replace {TOKEN} with actual token from login
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer {TOKEN}"
```

### Update Profile (Protected)
```bash
curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {TOKEN}" \
  -d '{
    "name": "Updated Name",
    "phone": "9876543210",
    "bio": "Computer Science Student"
  }'
```

### Change Password (Protected)
```bash
curl -X PUT http://localhost:5000/api/auth/change-password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {TOKEN}" \
  -d '{
    "currentPassword": "password123",
    "newPassword": "newpassword456"
  }'
```

---

## 2️⃣ COMPLAINT MANAGEMENT ENDPOINTS

### Submit New Complaint (Protected)
```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {TOKEN}" \
  -d '{
    "category": "academic",
    "subject": "Assignment deadline too tight",
    "description": "The assignment was given on Monday and due on Wednesday. Not enough time to complete.",
    "priority": "high"
  }'
```

**Category options:** academic, faculty, infrastructure, safety, other
**Priority options:** low, medium, high

### Get My Complaints (Protected)
```bash
curl -X GET http://localhost:5000/api/complaints/my-complaints \
  -H "Authorization: Bearer {TOKEN}"
```

### Get Single Complaint (Protected)
```bash
# Replace {COMPLAINT_ID} with actual complaint ID
curl -X GET http://localhost:5000/api/complaints/{COMPLAINT_ID} \
  -H "Authorization: Bearer {TOKEN}"
```

### Get All Complaints - Admin Only
```bash
# Use admin token here
curl -X GET "http://localhost:5000/api/complaints?status=pending&category=academic" \
  -H "Authorization: Bearer {ADMIN_TOKEN}"
```

**Query parameters:**
- `status=pending` (or: in-review, resolved, rejected)
- `category=academic` (or: faculty, infrastructure, safety, other)
- `priority=high` (or: low, medium)

### Add Admin Response (Admin Only)
```bash
curl -X PUT http://localhost:5000/api/complaints/{COMPLAINT_ID}/response \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {ADMIN_TOKEN}" \
  -d '{
    "admin_response": "We have reviewed your complaint. Please meet with the department head on Friday at 2 PM.",
    "status": "in-review"
  }'
```

### Update Complaint Status (Admin Only)
```bash
curl -X PUT http://localhost:5000/api/complaints/{COMPLAINT_ID}/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {ADMIN_TOKEN}" \
  -d '{
    "status": "resolved"
  }'
```

### Delete Complaint (Owner or Admin)
```bash
curl -X DELETE http://localhost:5000/api/complaints/{COMPLAINT_ID} \
  -H "Authorization: Bearer {TOKEN}"
```

---

## 3️⃣ STUDENT DASHBOARD ENDPOINTS

### Get Dashboard Summary (Student Only)
```bash
curl -X GET http://localhost:5000/api/student/dashboard \
  -H "Authorization: Bearer {STUDENT_TOKEN}"
```

**Returns:**
- Student info
- Attendance percentage
- Pending assignments
- Recent grades
- Complaints summary
- Upcoming events
- Notifications

### Get Attendance Details (Student Only)
```bash
curl -X GET "http://localhost:5000/api/student/attendance?month=2" \
  -H "Authorization: Bearer {STUDENT_TOKEN}"
```

**Query parameters (optional):**
- `subject_id={ID}` - Filter by subject
- `month={1-12}` - Filter by month

### Get Assignments Status (Student Only)
```bash
# Get pending assignments
curl -X GET "http://localhost:5000/api/student/assignments?status=pending" \
  -H "Authorization: Bearer {STUDENT_TOKEN}"
```

**Status options:** pending, submitted, graded, overdue

### Get Enrolled Subjects (Student Only)
```bash
curl -X GET http://localhost:5000/api/student/subjects \
  -H "Authorization: Bearer {STUDENT_TOKEN}"
```

### Mark Notification as Read (Student Only)
```bash
curl -X PUT http://localhost:5000/api/student/notifications/{NOTIFICATION_ID}/read \
  -H "Authorization: Bearer {STUDENT_TOKEN}"
```

---

## 4️⃣ GENERAL ENDPOINTS

### Health Check (No Auth Required)
```bash
curl http://localhost:5000/health
```

### API Info (No Auth Required)
```bash
curl http://localhost:5000/api
```

---

## 📋 TEST WORKFLOW

Follow this order to test everything:

1. **Register a new user** → Get token
2. **Login with credentials** → Get token
3. **Get profile** → Verify user data
4. **Update profile** → Change some data
5. **Submit complaint** → Get complaint ID
6. **View my complaints** → See submitted complaint
7. **Get dashboard** → See summary
8. **View attendance** → See attendance records
9. **View assignments** → See assignments
10. **View subjects** → See enrolled courses

### For Admin Testing:
1. Login with admin account
2. Get all complaints
3. Add response to complaint
4. Update complaint status

---

## 🔑 Sample Tokens

Instead of testing register/login every time, use existing users:

```
STUDENT TOKEN:
Email: student1@dronacharya.edu
Password: password123

ADMIN TOKEN:
Email: admin@dronacharya.edu
Password: password123

FACULTY TOKEN:
Email: faculty1@dronacharya.edu
Password: password123
```

---

## 💡 Tips for Testing

1. **Always use Authorization header** for protected routes
2. **Copy token carefully** (may contain spaces)
3. **Replace {PLACEHOLDERS}** with actual values
4. **Check response status codes**:
   - 200 = Success
   - 201 = Created
   - 400 = Bad Request
   - 401 = Unauthorized
   - 403 = Forbidden
   - 404 = Not Found
   - 500 = Server Error

5. **Read error messages** - they indicate what's wrong

---

## 🛠️ Using Postman (Alternative)

1. Import these as Postman requests
2. Create variables for:
   - `base_url` = http://localhost:5000
   - `token` = your_jwt_token
3. Use `{{base_url}}/api/auth/login` in URLs
4. Add header: `Authorization: Bearer {{token}}`
5. Save collection for reuse

---

## 📊 Expected Response Examples

### Successful Login
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzA2ODYwNDAwLCJleHAiOjE3MDc0NjU0MDB9.xxxxx",
  "user": {
    "id": 2,
    "email": "student1@dronacharya.edu",
    "name": "Rajesh Kumar",
    "role": "student",
    "dept": "CSE",
    "year": 3,
    "section": "A"
  }
}
```

### Complaint Submitted
```json
{
  "message": "Complaint submitted successfully",
  "complaint_id": 4
}
```

### Dashboard Response
```json
{
  "student": {
    "id": 2,
    "name": "Rajesh Kumar",
    "email": "student1@dronacharya.edu",
    "dept": "CSE",
    "year": 3,
    "section": "A"
  },
  "attendance": {
    "total": 30,
    "present": 25,
    "percentage": 83.33
  },
  "pendingAssignments": {...},
  "recentGrades": {...},
  "complaints": {...},
  "upcomingEvents": {...},
  "notifications": {...}
}
```

---

Happy Testing! 🎉
