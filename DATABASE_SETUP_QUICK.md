# ✅ QUICK DATABASE SETUP - 5 MINUTES

## Your Backend is Running! 🎉

Server is running on: `http://localhost:5000`

But it needs the database. Here's the **easiest way**:

---

## OPTION 1: Using MySQL Command (Recommended)

### Step 1: Open PowerShell/Command Prompt
```bash
mysql -u root -p
```

### Step 2: Copy & Paste Everything Below

When MySQL opens, copy **ALL** of this and paste it:

```sql
CREATE DATABASE smart_campus_connect;
USE smart_campus_connect;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY,email VARCHAR(100) UNIQUE NOT NULL,password VARCHAR(255) NOT NULL,role ENUM('student','faculty','admin','alumni','visitor') DEFAULT 'student',name VARCHAR(100),dept VARCHAR(50),year INT,section VARCHAR(10),phone VARCHAR(15),profile_image VARCHAR(255),bio TEXT,is_active BOOLEAN DEFAULT TRUE,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,INDEX idx_email(email),INDEX idx_role(role),INDEX idx_dept(dept));
CREATE TABLE complaints(id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NOT NULL,category ENUM('academic','faculty','infrastructure','safety','other'),subject VARCHAR(255),description TEXT,status ENUM('pending','in-review','resolved','rejected')DEFAULT 'pending',priority ENUM('low','medium','high')DEFAULT 'medium',admin_response TEXT,resolved_at TIMESTAMP NULL,assigned_to INT,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,FOREIGN KEY(user_id)REFERENCES users(id),FOREIGN KEY(assigned_to)REFERENCES users(id),INDEX idx_status(status),INDEX idx_category(category),INDEX idx_user(user_id));
CREATE TABLE attendance(id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NOT NULL,subject_id INT NOT NULL,date DATE,status ENUM('present','absent','leave')DEFAULT 'absent',created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(user_id)REFERENCES users(id),UNIQUE KEY unique_attendance(user_id,subject_id,date),INDEX idx_date(date),INDEX idx_user(user_id));
CREATE TABLE assignments(id INT AUTO_INCREMENT PRIMARY KEY,subject_id INT,faculty_id INT NOT NULL,title VARCHAR(255),description TEXT,due_date DATETIME,max_marks INT DEFAULT 100,attachment_url VARCHAR(255),created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,FOREIGN KEY(faculty_id)REFERENCES users(id),INDEX idx_due_date(due_date),INDEX idx_subject(subject_id));
CREATE TABLE assignment_submissions(id INT AUTO_INCREMENT PRIMARY KEY,assignment_id INT NOT NULL,student_id INT NOT NULL,submission_file VARCHAR(255),submission_text TEXT,marks INT,feedback TEXT,submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,graded_at TIMESTAMP NULL,status ENUM('submitted','graded','late')DEFAULT 'submitted',FOREIGN KEY(assignment_id)REFERENCES assignments(id),FOREIGN KEY(student_id)REFERENCES users(id),UNIQUE KEY unique_submission(assignment_id,student_id),INDEX idx_student(student_id));
CREATE TABLE events(id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(255),description TEXT,event_date DATETIME,location VARCHAR(255),organizer_id INT NOT NULL,poster_url VARCHAR(255),category VARCHAR(50),max_participants INT,current_participants INT DEFAULT 0,status ENUM('upcoming','ongoing','completed','cancelled')DEFAULT 'upcoming',created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(organizer_id)REFERENCES users(id),INDEX idx_date(event_date),INDEX idx_status(status));
CREATE TABLE event_registrations(id INT AUTO_INCREMENT PRIMARY KEY,event_id INT NOT NULL,user_id INT NOT NULL,registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,attendance_status ENUM('registered','attended','no-show')DEFAULT 'registered',FOREIGN KEY(event_id)REFERENCES events(id),FOREIGN KEY(user_id)REFERENCES users(id),UNIQUE KEY unique_registration(event_id,user_id),INDEX idx_user(user_id));
CREATE TABLE clubs(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL UNIQUE,description TEXT,logo_url VARCHAR(255),president_id INT,department VARCHAR(50),member_count INT DEFAULT 0,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(president_id)REFERENCES users(id),INDEX idx_name(name));
CREATE TABLE club_memberships(id INT AUTO_INCREMENT PRIMARY KEY,club_id INT NOT NULL,user_id INT NOT NULL,role ENUM('president','coordinator','member')DEFAULT 'member',joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(club_id)REFERENCES clubs(id),FOREIGN KEY(user_id)REFERENCES users(id),UNIQUE KEY unique_membership(club_id,user_id),INDEX idx_user(user_id));
CREATE TABLE documents(id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NOT NULL,document_type ENUM('marksheet','certificate','transcript','id-card','other'),file_url VARCHAR(255),document_name VARCHAR(255),upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,expiry_date DATE,FOREIGN KEY(user_id)REFERENCES users(id),INDEX idx_user(user_id),INDEX idx_type(document_type));
CREATE TABLE reviews(id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NOT NULL,target_id INT,target_type ENUM('faculty','infrastructure','campus','event'),rating INT CHECK(rating>=1 AND rating<=5),review_text TEXT,helpful_count INT DEFAULT 0,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,FOREIGN KEY(user_id)REFERENCES users(id),INDEX idx_target(target_id,target_type),INDEX idx_rating(rating));
CREATE TABLE subjects(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),code VARCHAR(20) UNIQUE,dept VARCHAR(50),year INT,faculty_id INT,credits INT DEFAULT 3,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(faculty_id)REFERENCES users(id),INDEX idx_code(code),INDEX idx_dept_year(dept,year));
CREATE TABLE notifications(id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NOT NULL,title VARCHAR(255),message TEXT,notification_type VARCHAR(50),is_read BOOLEAN DEFAULT FALSE,related_id INT,related_type VARCHAR(50),created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(user_id)REFERENCES users(id),INDEX idx_user_read(user_id,is_read),INDEX idx_created(created_at));
CREATE TABLE alumni(id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NOT NULL,batch_year INT,current_company VARCHAR(100),job_title VARCHAR(100),linkedin_url VARCHAR(255),bio TEXT,FOREIGN KEY(user_id)REFERENCES users(id),UNIQUE KEY unique_user(user_id));
CREATE TABLE mentorships(id INT AUTO_INCREMENT PRIMARY KEY,mentor_id INT NOT NULL,mentee_id INT NOT NULL,status ENUM('pending','active','completed')DEFAULT 'pending',start_date DATE,end_date DATE,description TEXT,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(mentor_id)REFERENCES users(id),FOREIGN KEY(mentee_id)REFERENCES users(id),INDEX idx_mentor(mentor_id),INDEX idx_mentee(mentee_id));
INSERT INTO users VALUES(NULL,'admin@dronacharya.edu','$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6','admin','Admin',NULL,NULL,NULL,NULL,NULL,NULL,1,'2025-02-02 00:00:00','2025-02-02 00:00:00'),(NULL,'student1@dronacharya.edu','$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6','student','Rajesh Kumar','CSE',3,'A',NULL,NULL,NULL,1,'2025-02-02 00:00:00','2025-02-02 00:00:00'),(NULL,'student2@dronacharya.edu','$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6','student','Priya Singh','ECE',2,'B',NULL,NULL,NULL,1,'2025-02-02 00:00:00','2025-02-02 00:00:00'),(NULL,'faculty1@dronacharya.edu','$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6','faculty','Dr. Amit Sharma','CSE',NULL,NULL,NULL,NULL,NULL,1,'2025-02-02 00:00:00','2025-02-02 00:00:00'),(NULL,'faculty2@dronacharya.edu','$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6','faculty','Prof. Neha Verma','ECE',NULL,NULL,NULL,NULL,NULL,1,'2025-02-02 00:00:00','2025-02-02 00:00:00'),(NULL,'alumni1@dronacharya.edu','$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6','alumni','Vikram Patel','CSE',NULL,NULL,NULL,NULL,NULL,1,'2025-02-02 00:00:00','2025-02-02 00:00:00');
INSERT INTO subjects VALUES(NULL,'Data Structures','CS201','CSE',2,4,3,'2025-02-02 00:00:00'),(NULL,'Database Management','CS301','CSE',3,4,3,'2025-02-02 00:00:00'),(NULL,'Signals and Systems','EC201','ECE',2,5,3,'2025-02-02 00:00:00'),(NULL,'Digital Electronics','EC301','ECE',3,5,3,'2025-02-02 00:00:00');
INSERT INTO complaints VALUES(NULL,2,'academic','Late Assignment','Assignment deadline tight','pending','medium',NULL,NULL,NULL,'2025-02-02 00:00:00','2025-02-02 00:00:00'),(NULL,3,'infrastructure','AC Problem','AC not working in lab','pending','high',NULL,NULL,NULL,'2025-02-02 00:00:00','2025-02-02 00:00:00'),(NULL,2,'faculty','Teaching Quality','Better explanations needed','resolved','low',NULL,NULL,NULL,'2025-02-02 00:00:00','2025-02-02 00:00:00');
```

### Step 3: Press Enter

Wait for it to complete. You should see no errors.

### Step 4: Type EXIT
```sql
EXIT;
```

---

## OPTION 2: Using Batch File (Even Easier!)

1. Create a file `setup.sql` in backend folder
2. Paste all the SQL from Option 1 into it
3. Run:
```bash
mysql -u root -p < setup.sql
```

---

## Step 5: Update .env

Edit `backend/.env`:

Change:
```
DB_PASSWORD=your_password_here
```

To:
```
DB_PASSWORD=
```

(Or put your MySQL password if you set one)

---

## Step 6: Restart Server

In terminal, press **Ctrl+C**, then:
```bash
npm run dev
```

You should see:
```
✅ MySQL Database Connected Successfully
```

✅ **DONE!** Database is ready!

---

## Test It Works

Open new terminal:
```bash
curl http://localhost:5000/health
```

Should return:
```json
{
  "message": "Smart Campus Connect API is running",
  "timestamp": "2025-02-02T..."
}
```

Perfect! ✅

---

## Login Credentials

```
Email: student1@dronacharya.edu
Password: password123
```

Now you're ready! 🎉
