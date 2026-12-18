
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://jvyfbioqclvuwztgkwlk.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_-W7PEV3q5sLJXMOT38s2zw_R2Z-4F2V';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);
