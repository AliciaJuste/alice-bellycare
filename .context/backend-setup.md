# Backend Setup - BellyCare

## Overview

This document outlines the setup of the backend infrastructure for the BellyCare project, focusing on database schema, authentication, API clients, and type generation using Supabase and Bun/TypeScript. This setup was adapted from a Next.js-centric prompt to fit the existing Bun/TypeScript project structure.

## 1. Database Schema

The following tables were created in the `public` schema of the Supabase PostgreSQL database, based on the ERD from `architecture-specs.md`.

### `public.profiles`

- **Purpose:** Stores user profile information, linked to `auth.users`.
- **Columns:**
  - `id` (UUID, PRIMARY KEY, REFERENCES `auth.users(id)` ON DELETE CASCADE)
  - `name` (VARCHAR(255))
  - `email` (VARCHAR(255) UNIQUE)
  - `created_at` (TIMESTAMPTZ DEFAULT NOW())
  - `updated_at` (TIMESTAMPTZ DEFAULT NOW())
- **Trigger:** `handle_new_user()` function and `on_auth_user_created` trigger automatically populate this table upon new user registration in `auth.users`.

### `public.meals`

- **Purpose:** Stores records of user meals.
- **Columns:**
  - `id` (UUID, PRIMARY KEY, DEFAULT `gen_random_uuid()`)
  - `user_id` (UUID, REFERENCES `public.profiles(id)` ON DELETE CASCADE)
  - `description` (TEXT)
  - `type` (ENUM `meal_type` - 'Breakfast', 'Lunch', 'Dinner', 'Snack')
  - `occurred_at` (TIMESTAMPTZ DEFAULT NOW())
  - `created_at` (TIMESTAMPTZ DEFAULT NOW())
  - `updated_at` (TIMESTAMPTZ DEFAULT NOW())

### `public.symptoms`

- **Purpose:** Stores records of user symptoms.
- **Columns:**
  - `id` (UUID, PRIMARY KEY, DEFAULT `gen_random_uuid()`)
  - `user_id` (UUID, REFERENCES `public.profiles(id)` ON DELETE CASCADE)
  - `type` (TEXT)
  - `intensity` (ENUM `symptom_intensity` - 'Low', 'Medium', 'High')
  - `occurred_at` (TIMESTAMPTZ DEFAULT NOW())
  - `created_at` (TIMESTAMPTZ DEFAULT NOW())
  - `updated_at` (TIMESTAMPTZ DEFAULT NOW())

### `public.lifestyle_factors`

- **Purpose:** Stores records of user lifestyle factors (e.g., stress, sleep).
- **Columns:**
  - `id` (UUID, PRIMARY KEY, DEFAULT `gen_random_uuid()`)
  - `user_id` (UUID, REFERENCES `public.profiles(id)` ON DELETE CASCADE)
  - `type` (ENUM `lifestyle_factor_type` - 'Stress', 'Sleep')
  - `value` (TEXT - e.g., 'Medium', '7.5 hours')
  - `occurred_at` (TIMESTAMPTZ DEFAULT NOW())
  - `created_at` (TIMESTAMPTZ DEFAULT NOW())
  - `updated_at` (TIMESTAMPTZ DEFAULT NOW())

## 2. Row Level Security (RLS)

RLS has been enabled on all custom tables to ensure data isolation. Policies restrict users to only access and modify their own records.

### `public.profiles`

- **RLS Enabled:** Yes
- **Policy "Users can view their own profile.":** `FOR SELECT USING (auth.uid() = id)`
- **Policy "Users can update their own profile.":** `FOR UPDATE USING (auth.uid() = id)`

### `public.meals`

- **RLS Enabled:** Yes
- **Policy "Users can manage their own meal records.":** `FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id)`

### `public.symptoms`

- **RLS Enabled:** Yes
- **Policy "Users can manage their own symptom records.":** `FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id)`

### `public.lifestyle_factors`

- **RLS Enabled:** Yes
- **Policy "Users can manage their own lifestyle factor records.":** `FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id)`

## 3. Authentication & API Client

### Centralized Configuration (`src/lib/config.ts`)

A central configuration file manages environment variables, ensuring type safety and validation.

```typescript
// src/lib/config.ts
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// ... validation checks ...

export const config = {
  supabase: {
    url: supabaseUrl,
    anonKey: supabaseAnonKey,
    serviceRoleKey: supabaseServiceRoleKey,
  },
};
```

### Supabase Client (`src/lib/supabase/client.ts`)

A singleton Supabase client instance, typed with the generated database types, is provided for application-wide use.

```typescript
// src/lib/supabase/client.ts
import { Database } from '../../types/supabase'; // Corrected path
import { createClient } from '@supabase/supabase-js';
import { config } from '../config';

export const supabase = createClient<Database>(config.supabase.url, config.supabase.anonKey);
```

## 4. Environment Variables

- **Strategy:** Using `.env` file (standard for Bun/TypeScript projects). Bun automatically loads these variables.
- **Required Variables:**
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY` (for server-side/admin operations)
- **Location:** `.env` file in the project root.

## 5. TypeScript Types

- **Generated File:** `src/types/supabase.ts`
- **Command:** `supabase gen types typescript --project-id lrfzhilourbhrolguqtz > src/types/supabase.ts`
- **Purpose:** Provides type safety for database interactions, ensuring queries and data manipulations align with the Supabase schema.

## 6. Commands & Utilities

### Seeding the Database (`scripts/seed.ts`)

A script to populate the database with dummy user data, including meals, symptoms, and lifestyle factors.

```typescript
// scripts/seed.ts (snippet)
import { supabase } from '../src/lib/supabase/client';

async function seed() {
  // ... logic to sign up a dummy user and insert data ...
}
seed();
```

**To Run:**

1.  Ensure `.env` is configured with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
2.  Execute: `bun run scripts/seed.ts`

### TypeScript Check

To validate type integrity:

`bun run tsc --noEmit`

## 7. Troubleshooting

- **"Cannot find module '../../types/supabase'"**: Ensure `src/types/supabase.ts` exists and the import path in `src/lib/supabase/client.ts` is correct. Regenerate types if schema changed.
- **Missing Environment Variables**: Verify `.env` file exists and contains all required Supabase credentials.
- **Seeding Errors**: Check RLS policies, user authentication status in the script, and network connectivity to Supabase.

## 8. Next Steps

Now that the backend infrastructure is in place, you can proceed with implementing the application's features, connecting your frontend components to the Supabase client (`src/lib/supabase/client.ts`) and leveraging the generated types for robust and type-safe data interactions.
