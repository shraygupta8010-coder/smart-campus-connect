# 🔧 SETUP DATABASE - STEP BY STEP

Your backend server is running but needs the database setup. Follow these steps:

## STEP 1: Open MySQL Command Line

**On Windows:**
```bash
mysql -u root -p
```

When prompted, enter your MySQL password (leave blank if you didn't set one during MySQL installation).

## STEP 2: Create the Database

Copy and paste **ALL** of this into your MySQL command line:

```sql
CREATE DATABASE IF NOT EXISTS smart_campus_connect;
USE smart_campus_connect;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','faculty','admin','alumni','visitor') NOT NULL DEFAULT 'student',
  name VARCHAR(100) NOT NULL,
  dept VARCHAR(50),
  year INT,
  section VARCHAR(10),
  phone VARCHAR(15),
  profile_image VARCHAR(255),
  bio TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role),
  INDEX idx_dept (dept)
);

CREATE TABLE IF NOT EXISTS complaints (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  category ENUM('academic','faculty','infrastructure','safety','other') NOT NULL,
  subject VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('pending','in-review','resolved','rejected') DEFAULT 'pending',
  priority ENUM('low','medium','high') DEFAULT 'medium',
  admin_response TEXT,
  resolved_at TIMESTAMP NULL,
  assigned_to INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (assigned_to) REFERENCES users(id),
  INDEX idx_status (status),
  INDEX idx_category (category),
  INDEX idx_user (user_id)
);

CREATE TABLE IF NOT EXISTS attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  subject_id INT NOT NULL,
  date DATE NOT NULL,
  status ENUM('present','absent','leave') DEFAULT 'absent',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE KEY unique_attendance (user_id, subject_id, date),
  INDEX idx_date (date),
  INDEX idx_user (user_id)
);

CREATE TABLE IF NOT EXISTS assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  subject_id INT NOT NULL,
  faculty_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  due_date DATETIME NOT NULL,
  max_marks INT DEFAULT 100,
  attachment_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (faculty_id) REFERENCES users(id),
  INDEX idx_due_date (due_date),
  INDEX idx_subject (subject_id)
);

CREATE TABLE IF NOT EXISTS assignment_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assignment_id INT NOT NULL,
  student_id INT NOT NULL,
  submission_file VARCHAR(255),
  submission_text TEXT,
  marks INT,
  feedback TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  graded_at TIMESTAMP NULL,
  status ENUM('submitted','graded','late') DEFAULT 'submitted',
  FOREIGN KEY (assignment_id) REFERENCES assignments(id),
  FOREIGN KEY (student_id) REFERENCES users(id),
  UNIQUE KEY unique_submission (assignment_id, student_id),
  INDEX idx_student (student_id)
);

CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_date DATETIME NOT NULL,
  location VARCHAR(255),
  organizer_id INT NOT NULL,
  poster_url VARCHAR(255),
  category VARCHAR(50),
  max_participants INT,
  current_participants INT DEFAULT 0,
  status ENUM('upcoming','ongoing','completed','cancelled') DEFAULT 'upcoming',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (organizer_id) REFERENCES users(id),
  INDEX idx_date (event_date),
  INDEX idx_status (status)
);

CREATE TABLE IF NOT EXISTS event_registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  user_id INT NOT NULL,
  registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  attendance_status ENUM('registered','attended','no-show') DEFAULT 'registered',
  FOREIGN KEY (event_id) REFERENCES events(id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE KEY unique_registration (event_id, user_id),
  INDEX idx_user (user_id)
);

CREATE TABLE IF NOT EXISTS clubs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  logo_url VARCHAR(255),
  president_id INT,
  department VARCHAR(50),
  member_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (president_id) REFERENCES users(id),
  INDEX idx_name (name)
);

CREATE TABLE IF NOT EXISTS club_memberships (
  id INT AUTO_INCREMENT PRIMARY KEY,
  club_id INT NOT NULL,
  user_id INT NOT NULL,
  role ENUM('president','coordinator','member') DEFAULT 'member',
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (club_id) REFERENCES clubs(id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE KEY unique_membership (club_id, user_id),
  INDEX idx_user (user_id)
);

CREATE TABLE IF NOT EXISTS documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  document_type ENUM('marksheet','certificate','transcript','id-card','other') NOT NULL,
  file_url VARCHAR(255) NOT NULL,
  document_name VARCHAR(255),
  upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expiry_date DATE,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_user (user_id),
  INDEX idx_type (document_type)
);

CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  target_id INT NOT NULL,
  target_type ENUM('faculty','infrastructure','campus','event') NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  helpful_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_target (target_id, target_type),
  INDEX idx_rating (rating)
);

CREATE TABLE IF NOT EXISTS subjects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL,
  dept VARCHAR(50) NOT NULL,
  year INT NOT NULL,
  faculty_id INT,
  credits INT DEFAULT 3,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (faculty_id) REFERENCES users(id),
  INDEX idx_code (code),
  INDEX idx_dept_year (dept, year)
);

CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT,
  notification_type VARCHAR(50),
  is_read BOOLEAN DEFAULT FALSE,
  related_id INT,
  related_type VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_user_read (user_id, is_read),
  INDEX idx_created (created_at)
);

CREATE TABLE IF NOT EXISTS alumni (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  batch_year INT,
  current_company VARCHAR(100),
  job_title VARCHAR(100),
  linkedin_url VARCHAR(255),
  bio TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE KEY unique_user (user_id)
);

CREATE TABLE IF NOT EXISTS mentorships (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mentor_id INT NOT NULL,
  mentee_id INT NOT NULL,
  status ENUM('pending','active','completed') DEFAULT 'pending',
  start_date DATE,
  end_date DATE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (mentor_id) REFERENCES users(id),
  FOREIGN KEY (mentee_id) REFERENCES users(id),
  INDEX idx_mentor (mentor_id),
  INDEX idx_mentee (mentee_id)
);

-- SAMPLE DATA
INSERT INTO users (email, password, role, name, dept, year, section) VALUES
('admin@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'admin', 'Admin User', 'Admin', NULL, NULL),
('student1@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'student', 'Rajesh Kumar', 'CSE', 3, 'A'),
('student2@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'student', 'Priya Singh', 'ECE', 2, 'B'),
('faculty1@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'faculty', 'Dr. Amit Sharma', 'CSE', NULL, NULL),
('faculty2@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'faculty', 'Prof. Neha Verma', 'ECE', NULL, NULL),
('alumni1@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'alumni', 'Vikram Patel', 'CSE', NULL, NULL);

INSERT INTO subjects (name, code, dept, year, faculty_id, credits) VALUES
('Data Structures', 'CS201', 'CSE', 2, 4, 3),
('Database Management', 'CS301', 'CSE', 3, 4, 3),
('Signals and Systems', 'EC201', 'ECE', 2, 5, 3),
('Digital Electronics', 'EC301', 'ECE', 3, 5, 3);

INSERT INTO complaints (user_id, category, subject, description, status, priority) VALUES
(2, 'academic', 'Late Assignment Submission', 'Assignment deadline was very tight', 'pending', 'medium'),
(3, 'infrastructure', 'Classroom AC Problem', 'Air conditioning not working in lab', 'pending', 'high'),
(2, 'faculty', 'Quality of Teaching', 'Need better explanation of concepts', 'resolved', 'low');
```

## STEP 3: Verify Database Created

Type this in MySQL:
```sql
SHOW DATABASES;
USE smart_campus_connect;
SHOW TABLES;
```

You should see 15 tables listed.

## STEP 4: Exit MySQL

```sql
EXIT;
```

## STEP 5: Update .env File

Now update your `backend/.env` file. Change this line:
```
DB_PASSWORD=your_password_here
```

To:
```
DB_PASSWORD=
```

(Leave it blank if you didn't set a password during MySQL installation, or put your actual MySQL password)

## STEP 6: Restart Backend Server

In VS Code terminal, press **Ctrl+C** to stop the server, then run:
```bash
npm run dev
```

You should now see:
```
✅ MySQL Database Connected Successfully
```

## DONE! ✅

Your database is set up and backend is connected!

Next: Test the APIs using the commands in `API_TESTING.md`
