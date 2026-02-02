const { createClient } = require('@supabase/supabase-js');

// Load dotenv in development only
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL || process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY
);

// Test the connection
async function testConnection() {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id', { count: 'exact' })
      .limit(1);
    
    if (error) throw error;
    console.log('✅ Supabase Database Connected Successfully');
  } catch (err) {
    console.error('❌ Database Connection Error:', err.message);
  }
}

testConnection();

module.exports = supabase;

