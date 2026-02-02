const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

// 1. Critical Configuration Check
// This stops the server immediately if keys are missing, saving you hours of debugging.
if (!supabaseUrl || !supabaseKey) {
    console.error(`
❌ CRITICAL ERROR: Supabase configuration missing!
Check your .env file for:
- SUPABASE_URL
- SUPABASE_ANON_KEY
    `);
    process.exit(1); 
}

// 2. Client Initialization
// We've enabled 'auth' persistence settings in case you use Supabase Auth on the frontend later.
const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        persistSession: false, // Recommended for Node.js backends
        autoRefreshToken: true
    }
});

// 3. Connection Feedback
// Keeps the console clean but provides the essential "Golden Signal."
console.log('🔌 Supabase Client Initialized');
if (process.env.NODE_ENV === 'development') {
    console.log(`📡 Connected to: ${supabaseUrl}`);
}

module.exports = supabase;