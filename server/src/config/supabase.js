const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Supabase URL or Key is missing in .env file');
}

if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.log('Using Supabase Service Role Key');
} else {
    console.log('Using Supabase Anon Key');
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
