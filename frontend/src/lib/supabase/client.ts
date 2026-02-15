// frontend/src/lib/supabase/client.ts
import { createClient } from '@supabase/supabase-js';
import type { Database } from '../../../../src/types/supabase'; // Relative path to monorepo root src/types

const supabaseUrl = import.meta.env.VITE_NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing environment variables for Supabase in frontend/.env');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
