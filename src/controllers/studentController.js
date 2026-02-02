const supabase = require('../config/db');

// Get Student Dashboard
exports.getDashboard = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get student info
    const { data: users, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId);

    if (userError) throw userError;
    const student = users[0];

    // Get attendance summary
    const { count: presentDays } = await supabase
      .from('attendance')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .eq('status', 'present');

    const { count: totalAttendance } = await supabase
      .from('attendance')
      .select('*', { count: 'exact' })
      .eq('user_id', userId);

    const attendancePercentage = totalAttendance > 0 ? ((presentDays / totalAttendance) * 100).toFixed(2) : 0;

    // Get pending assignments
    const { data: pendingAssignments, error: assignError } = await supabase
      .from('assignments')
      .select('*, subjects(name), users(name)')
      .gt('due_date', new Date().toISOString())
      .order('due_date', { ascending: true })
      .limit(5);

    if (assignError) throw assignError;

    // Get recent grades
    const { data: recentGrades, error: gradesError } = await supabase
      .from('assignment_submissions')
      .select('*, assignments(title, subjects(name))')
      .eq('student_id', userId)
      .not('marks', 'is', null)
      .order('graded_at', { ascending: false })
      .limit(5);

    if (gradesError) throw gradesError;

    // Get complaints summary
    const { data: allComplaints, error: complaintsError } = await supabase
      .from('complaints')
      .select('status')
      .eq('user_id', userId);

    if (complaintsError) throw complaintsError;

    let complaintsSummary = {
      pending: 0,
      'in-review': 0,
      resolved: 0,
      rejected: 0
    };

    allComplaints.forEach(complaint => {
      complaintsSummary[complaint.status]++;
    });

    // Get upcoming events
    const { data: upcomingEvents, error: eventsError } = await supabase
      .from('events')
      .select('*')
      .gt('event_date', new Date().toISOString())
      .eq('status', 'upcoming')
      .order('event_date', { ascending: true })
      .limit(5);

    if (eventsError) throw eventsError;

    // Get notifications
    const { data: notifications, error: notificationsError } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .eq('is_read', false)
      .order('created_at', { ascending: false })
      .limit(10);

    if (notificationsError) throw notificationsError;

    res.status(200).json({
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        dept: student.dept,
        year: student.year,
        section: student.section
      },
      attendance: {
        total: totalAttendance,
        present: presentDays,
        percentage: attendancePercentage
      },
      pendingAssignments: pendingAssignments.length,
      assignments: pendingAssignments,
      recentGrades,
      complaintsSummary,
      upcomingEvents,
      unreadNotifications: notifications.length,
      notifications
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Server error fetching dashboard' });
  }
};

// Get Attendance
exports.getAttendance = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { data: attendance, error } = await supabase
      .from('attendance')
      .select('*, subjects(name, code)')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) throw error;

    res.status(200).json({
      total: attendance.length,
      attendance
    });
  } catch (error) {
    console.error('Attendance error:', error);
    res.status(500).json({ message: 'Server error fetching attendance' });
  }
};

// Get Assignments
exports.getAssignments = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { status } = req.query;

    let query = supabase
      .from('assignment_submissions')
      .select('*, assignments(title, description, due_date, subjects(name))')
      .eq('student_id', userId);

    if (status) {
      query = query.eq('status', status);
    }

    const { data: assignments, error } = await query
      .order('submitted_at', { ascending: false });

    if (error) throw error;

    res.status(200).json({
      total: assignments.length,
      assignments
    });
  } catch (error) {
    console.error('Assignments error:', error);
    res.status(500).json({ message: 'Server error fetching assignments' });
  }
};

// Get Subjects
exports.getSubjects = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { data: user, error: userError } = await supabase
      .from('users')
      .select('dept, year')
      .eq('id', userId);

    if (userError) throw userError;

    const { data: subjects, error } = await supabase
      .from('subjects')
      .select('*, users(name)')
      .eq('dept', user[0].dept)
      .eq('year', user[0].year);

    if (error) throw error;

    res.status(200).json({
      total: subjects.length,
      subjects
    });
  } catch (error) {
    console.error('Subjects error:', error);
    res.status(500).json({ message: 'Server error fetching subjects' });
  }
};

// Mark Notification as Read
exports.markNotificationRead = async (req, res) => {
  try {
    const { notificationId } = req.params;
    const userId = req.user.userId;

    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)
      .eq('user_id', userId);

    if (error) throw error;

    res.status(200).json({ message: 'Notification marked as read' });
  } catch (error) {
    console.error('Mark notification error:', error);
    res.status(500).json({ message: 'Server error marking notification' });
  }
};

// Get Grades/Marks
exports.getGrades = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { data: grades, error } = await supabase
      .from('assignment_submissions')
      .select('*, assignments(title, max_marks, subjects(name))')
      .eq('student_id', userId)
      .not('marks', 'is', null)
      .order('graded_at', { ascending: false });

    if (error) throw error;

    // Calculate statistics
    let totalMarks = 0;
    let totalMaxMarks = 0;
    let submittedCount = 0;

    grades.forEach(grade => {
      if (grade.marks !== null) {
        totalMarks += grade.marks;
        totalMaxMarks += grade.assignments.max_marks || 100;
        submittedCount++;
      }
    });

    const averagePercentage = submittedCount > 0 ? ((totalMarks / totalMaxMarks) * 100).toFixed(2) : 0;

    res.status(200).json({
      total: grades.length,
      grades,
      statistics: {
        totalMarks,
        averagePercentage,
        submittedCount
      }
    });
  } catch (error) {
    console.error('Grades error:', error);
    res.status(500).json({ message: 'Server error fetching grades' });
  }
};

// Get Registered Events
exports.getRegisteredEvents = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { data: registrations, error } = await supabase
      .from('event_registrations')
      .select('*, events(*)')
      .eq('user_id', userId)
      .order('registered_at', { ascending: false });

    if (error) throw error;

    res.status(200).json({
      total: registrations.length,
      events: registrations
    });
  } catch (error) {
    console.error('Events error:', error);
    res.status(500).json({ message: 'Server error fetching events' });
  }
};
