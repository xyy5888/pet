import { createClient } from '@supabase/supabase-js';

// TODO: Replace with your actual Supabase project URL and Anon Key
const supabaseUrl = 'https://dziswxrjyhjftrdzeryd.supabase.co';
const supabaseKey = 'sb_publishable_RmAfDJAaG49Rxy4E1BWhQw_SShhqOUa';

export const supabase = createClient(supabaseUrl, supabaseKey);
