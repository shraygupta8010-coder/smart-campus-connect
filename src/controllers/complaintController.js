const supabase = require('../config/db');

// Create Complaint
exports.createComplaint = async (req, res) => {
  try {
    const { category, subject, description, priority } = req.body;
    const userId = req.user.userId;

    // Validation
    if (!category || !subject || !description) {
      return res.status(400).json({ 
        message: 'Category, subject, and description are required' 
      });
    }

    // Insert complaint
    const { data, error } = await supabase
      .from('complaints')
      .insert([{
        user_id: userId,
        category,
        subject,
        description,
        priority: priority || 'medium'
      }])
      .select();

    if (error) throw error;

    res.status(201).json({
      message: 'Complaint submitted successfully',
      complaint_id: data[0].id
    });
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({ message: 'Server error creating complaint' });
  }
};

// Get My Complaints (Student)
exports.getMyComplaints = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { data: complaints, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.status(200).json({
      total: complaints.length,
      complaints
    });
  } catch (error) {
    console.error('Get complaints error:', error);
    res.status(500).json({ message: 'Server error fetching complaints' });
  }
};

// Get All Complaints (Admin)
exports.getAllComplaints = async (req, res) => {
  try {
    const { status, category, priority } = req.query;
    
    let query = supabase
      .from('complaints')
      .select('*')
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }
    if (category) {
      query = query.eq('category', category);
    }
    if (priority) {
      query = query.eq('priority', priority);
    }

    const { data: complaints, error } = await query;

    if (error) throw error;

    res.status(200).json({
      total: complaints.length,
      complaints
    });
  } catch (error) {
    console.error('Get all complaints error:', error);
    res.status(500).json({ message: 'Server error fetching complaints' });
  }
};

// Get Single Complaint
exports.getComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: complaints, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('id', id);

    if (error) throw error;
    if (complaints.length === 0) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.status(200).json({ complaint: complaints[0] });
  } catch (error) {
    console.error('Get complaint error:', error);
    res.status(500).json({ message: 'Server error fetching complaint' });
  }
};

// Add Admin Response (Admin Only)
exports.addResponse = async (req, res) => {
  try {
    const { id } = req.params;
    const { admin_response, status } = req.body;

    if (!admin_response) {
      return res.status(400).json({ message: 'Response is required' });
    }

    const { error } = await supabase
      .from('complaints')
      .update({
        admin_response,
        status: status || 'in-review',
        resolved_at: status === 'resolved' ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq('id', id);

    if (error) throw error;

    res.status(200).json({ message: 'Response added successfully' });
  } catch (error) {
    console.error('Add response error:', error);
    res.status(500).json({ message: 'Server error adding response' });
  }
};

// Update Complaint Status (Admin)
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'in-review', 'resolved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const { error } = await supabase
      .from('complaints')
      .update({
        status,
        resolved_at: status === 'resolved' ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq('id', id);

    if (error) throw error;

    res.status(200).json({ message: 'Status updated successfully' });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ message: 'Server error updating status' });
  }
};

// Delete Complaint (Only by creator or admin)
exports.deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Check if complaint belongs to user or user is admin
    const { data: complaints, error: checkError } = await supabase
      .from('complaints')
      .select('user_id')
      .eq('id', id);

    if (checkError) throw checkError;
    if (complaints.length === 0) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (complaints[0].user_id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You can only delete your own complaints' });
    }

    const { error: deleteError } = await supabase
      .from('complaints')
      .delete()
      .eq('id', id);

    if (deleteError) throw deleteError;

    res.status(200).json({ message: 'Complaint deleted successfully' });
  } catch (error) {
    console.error('Delete complaint error:', error);
    res.status(500).json({ message: 'Server error deleting complaint' });
  }
};
