const supabase = require('../config/db');

// Exporting as "getDocuments"
exports.getDocuments = async (req, res) => {
  try {
    const { dept, year, category } = req.query;
    let query = supabase.from('academic_documents').select('*');

    if (dept) query = query.eq('dept', dept);
    if (year) query = query.eq('year', year);
    if (category) query = query.eq('category', category);

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) throw error;
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Vault access error', error: error.message });
  }
};

exports.uploadDocument = async (req, res) => {
    // ... existing upload code ...
};