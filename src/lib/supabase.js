import { createClient } from '@supabase/supabase-js';

// In Vite, we use import.meta.env to access .env variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Supabase URL or Anon Key is missing. Check your .env file!");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);