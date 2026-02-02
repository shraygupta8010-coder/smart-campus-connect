const supabase = require('../config/db');

// File a new complaint
exports.fileComplaint = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const student_id = req.user.id;

    // 1. Basic Validation
    if (!title || !description || !category) {
      return res.status(400).json({ message: 'All fields (title, description, category) are required' });
    }

    // 2. Insert into Supabase
    const { data, error } = await supabase
      .from('complaints')
      .insert([{ student_id, title, description, category }])
      .select();

    if (error) throw error;

    res.status(201).json({ 
      message: 'Complaint filed successfully!', 
      complaint: data[0] 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error filing complaint', error: error.message });
  }
};

// Get all complaints for the logged-in student
exports.getMyComplaints = async (req, res) => {
  try {
    const student_id = req.user.id;

    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('student_id', student_id)
      .order('created_at', { ascending: false }); // Show latest first

    if (error) throw error;

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching complaints', error: error.message });
  }
};