const supabase = require('../config/db');

// Fetch all registered clubs
exports.getAllClubs = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('clubs')
      .select('*, users(name)') // Join with users to see the lead's name
      .order('name', { ascending: true });

    if (error) throw error;
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching clubs', error: error.message });
  }
};

// Join a club
exports.joinClub = async (req, res) => {
  try {
    const { club_id } = req.body;
    const user_id = req.user.id; // From auth middleware

    const { data, error } = await supabase
      .from('club_memberships')
      .insert([{ club_id, user_id }])
      .select();

    if (error) {
        if (error.code === '23505') return res.status(400).json({ message: 'Already a member!' });
        throw error;
    }

    res.status(201).json({ message: 'Welcome to the club!', data: data[0] });
  } catch (error) {
    res.status(500).json({ message: 'Failed to join club', error: error.message });
  }
};