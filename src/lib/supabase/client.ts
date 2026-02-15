// src/lib/supabase/client.ts
import { Database } from '../../types/supabase';
import { createClient } from '@supabase/supabase-js';
import { config } from '../config';

// TODO: Replace 'any' with generated types from src/types/supabase.ts in Phase 5
export const supabase = createClient<Database>(config.supabase.url, config.supabase.anonKey);
