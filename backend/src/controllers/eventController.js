const supabase = require('../config/db');

// Get all upcoming campus events
exports.getAllEvents = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: true });

    if (error) throw error;
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching events', error: error.message });
  }
};

// Register for an event
exports.registerForEvent = async (req, res) => {
  try {
    const { event_id } = req.body;
    const userId = req.user.id; // Comes from auth middleware

    const { data, error } = await supabase
      .from('event_registrations')
      .insert([{ event_id, user_id: userId }])
      .select();

    if (error) throw error;
    res.status(201).json({ message: 'Registered successfully!', registration: data[0] });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
};