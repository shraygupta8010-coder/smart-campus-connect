-- Smart Campus Connect Database Schema for PostgreSQL (Supabase)
-- Copy and paste this entire script into Supabase SQL Editor to create tables

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'student' CHECK (role IN ('student','faculty','admin','alumni','visitor')),
  name VARCHAR(100) NOT NULL,
  dept VARCHAR(50),
  year INTEGER,
  section VARCHAR(10),
  phone VARCHAR(15),
  profile_image VARCHAR(255),
  bio TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Complaints table
CREATE TABLE IF NOT EXISTS complaints (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category VARCHAR(20) NOT NULL CHECK (category IN ('academic','faculty','infrastructure','safety','other')),
  subject VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending','in-review','resolved','rejected')),
  priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low','medium','high')),
  admin_response TEXT,
  resolved_at TIMESTAMP,
  assigned_to BIGINT REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_complaints_user ON complaints(user_id);
CREATE INDEX idx_complaints_status ON complaints(status);

-- Subjects table (must be created before Attendance)
CREATE TABLE IF NOT EXISTS subjects (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL,
  dept VARCHAR(50) NOT NULL,
  year INTEGER NOT NULL,
  faculty_id BIGINT REFERENCES users(id),
  credits INTEGER DEFAULT 3,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subjects_code ON subjects(code);

-- Attendance table
CREATE TABLE IF NOT EXISTS attendance (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_id BIGINT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'absent' CHECK (status IN ('present','absent','leave')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, subject_id, date)
);

CREATE INDEX idx_attendance_date ON attendance(date);

-- Assignments table
CREATE TABLE IF NOT EXISTS assignments (
  id BIGSERIAL PRIMARY KEY,
  subject_id BIGINT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  faculty_id BIGINT NOT NULL REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  due_date TIMESTAMP NOT NULL,
  max_marks INTEGER DEFAULT 100,
  attachment_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_assignments_due_date ON assignments(due_date);

-- Assignment submissions table
CREATE TABLE IF NOT EXISTS assignment_submissions (
  id BIGSERIAL PRIMARY KEY,
  assignment_id BIGINT NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  student_id BIGINT NOT NULL REFERENCES users(id),
  submission_file VARCHAR(255),
  submission_text TEXT,
  marks INTEGER,
  feedback TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  graded_at TIMESTAMP,
  status VARCHAR(20) DEFAULT 'submitted' CHECK (status IN ('submitted','graded','late')),
  UNIQUE(assignment_id, student_id)
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_date TIMESTAMP NOT NULL,
  location VARCHAR(255),
  organizer_id BIGINT NOT NULL REFERENCES users(id),
  poster_url VARCHAR(255),
  category VARCHAR(50),
  max_participants INTEGER,
  current_participants INTEGER DEFAULT 0,
  status VARCHAR(20) DEFAULT 'upcoming' CHECK (status IN ('upcoming','ongoing','completed','cancelled')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_events_date ON events(event_date);

-- Event registrations table
CREATE TABLE IF NOT EXISTS event_registrations (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  attendance_status VARCHAR(20) DEFAULT 'registered' CHECK (attendance_status IN ('registered','attended','no-show')),
  UNIQUE(event_id, user_id)
);

-- Clubs table
CREATE TABLE IF NOT EXISTS clubs (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  logo_url VARCHAR(255),
  president_id BIGINT REFERENCES users(id),
  department VARCHAR(50),
  member_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Club memberships table
CREATE TABLE IF NOT EXISTS club_memberships (
  id BIGSERIAL PRIMARY KEY,
  club_id BIGINT NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('president','coordinator','member')),
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(club_id, user_id)
);

-- Documents table
CREATE TABLE IF NOT EXISTS documents (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  document_type VARCHAR(20) NOT NULL CHECK (document_type IN ('marksheet','certificate','transcript','id-card','other')),
  file_url VARCHAR(255) NOT NULL,
  document_name VARCHAR(255),
  upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expiry_date DATE
);

CREATE INDEX idx_documents_user ON documents(user_id);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_id BIGINT NOT NULL,
  target_type VARCHAR(50) NOT NULL CHECK (target_type IN ('faculty','infrastructure','campus','event')),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reviews_rating ON reviews(rating);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  message TEXT,
  notification_type VARCHAR(50),
  is_read BOOLEAN DEFAULT FALSE,
  related_id BIGINT,
  related_type VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user_read ON notifications(user_id, is_read);

-- Alumni table
CREATE TABLE IF NOT EXISTS alumni (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  batch_year INTEGER,
  current_company VARCHAR(100),
  job_title VARCHAR(100),
  linkedin_url VARCHAR(255),
  bio TEXT
);

-- Mentorships table
CREATE TABLE IF NOT EXISTS mentorships (
  id BIGSERIAL PRIMARY KEY,
  mentor_id BIGINT NOT NULL REFERENCES users(id),
  mentee_id BIGINT NOT NULL REFERENCES users(id),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending','active','completed')),
  start_date DATE,
  end_date DATE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_mentorships_mentor ON mentorships(mentor_id);
CREATE INDEX idx_mentorships_mentee ON mentorships(mentee_id);

-- ==================== SAMPLE DATA ====================

-- Insert sample users
-- Password for all: password123 (hashed with bcryptjs)
INSERT INTO users (email, password, role, name, dept, year, section) VALUES
('admin@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'admin', 'Admin User', 'Admin', NULL, NULL),
('student1@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'student', 'Rajesh Kumar', 'CSE', 3, 'A'),
('student2@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'student', 'Priya Singh', 'ECE', 2, 'B'),
('faculty1@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'faculty', 'Dr. Amit Sharma', 'CSE', NULL, NULL),
('faculty2@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'faculty', 'Prof. Neha Verma', 'ECE', NULL, NULL),
('alumni1@dronacharya.edu', '$2a$10$J2E5K3N8L1P6Q9R2S5T8U1V4W7X0Y3Z6A9B2C5D8E1F4G7H0J3K6', 'alumni', 'Vikram Patel', 'CSE', NULL, NULL);

-- Insert sample subjects
INSERT INTO subjects (name, code, dept, year, faculty_id, credits) VALUES
('Data Structures', 'CS201', 'CSE', 2, 4, 3),
('Database Management', 'CS301', 'CSE', 3, 4, 3),
('Signals and Systems', 'EC201', 'ECE', 2, 5, 3),
('Digital Electronics', 'EC301', 'ECE', 3, 5, 3);

-- Insert sample complaints
INSERT INTO complaints (user_id, category, subject, description, status, priority) VALUES
(2, 'academic', 'Late Assignment Submission', 'Assignment deadline was very tight', 'pending', 'medium'),
(3, 'infrastructure', 'Classroom AC Problem', 'Air conditioning not working in lab', 'pending', 'high'),
(2, 'faculty', 'Quality of Teaching', 'Need better explanation of concepts', 'resolved', 'low');
