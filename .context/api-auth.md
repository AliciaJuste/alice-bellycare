# API Authentication - BellyCare

## 1. Authentication Methods

The BellyCare application utilizes **Supabase Auth** for user authentication, providing a secure and robust system based on JSON Web Tokens (JWT) and cookie-based sessions.

- **Flow:** User signup -> user login -> session management (handled by Supabase SDK).

## 2. Supabase Client Usage

The primary way to interact with Supabase, including authentication and database operations, is through the centralized Supabase client.

- **Client Instance:** `src/lib/supabase/client.ts` exports a singleton `supabase` instance.

```typescript
// Example: Importing the Supabase client
import { supabase } from '@/lib/supabase/client';

// Example: Signing up a new user
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123',
});

// Example: Signing in an existing user
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123',
});

// Example: Fetching user session
const {
  data: { session },
  error,
} = await supabase.auth.getSession();

// Example: Logging out
await supabase.auth.signOut();
```

## 3. Protecting Endpoints and Data

### Row Level Security (RLS)

All database tables (`profiles`, `meals`, `symptoms`, `lifestyle_factors`) have **Row Level Security (RLS)** enabled. Policies are configured to ensure that:

- Users can only `SELECT`, `INSERT`, `UPDATE`, and `DELETE` their own data.
- The `user_id` column in `meals`, `symptoms`, and `lifestyle_factors` tables is checked against `auth.uid()` (the ID of the currently authenticated user).
- The `profiles` table allows users to select and update their own profile by matching `auth.uid()` with the `id` column.

This provides a strong layer of data protection directly at the database level.

### Server-Side Operations (if applicable)

For any server-side logic (e.g., in a Bun server, or Edge Functions), you can use the `SUPABASE_SERVICE_ROLE_KEY` via the `config.supabase.serviceRoleKey`.

**⚠️ WARNING:** The `SUPABASE_SERVICE_ROLE_KEY` provides full bypass to RLS and grants administrative access to your database. **NEVER expose this key on the client-side.** Only use it in secure server-side environments or Supabase Edge Functions.

## 4. Environment Variables

Authentication credentials are managed via environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`: Public URL of your Supabase project.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Public "anon" key for client-side access.
- `SUPABASE_SERVICE_ROLE_KEY`: Secret key for server-side administrative access (should be kept secure).

These are loaded from the `.env` file and accessed via `src/lib/config.ts`.

## 5. Testing and Debugging

### Testing Authentication Flow

1.  **Manual Testing:**
    - Implement registration and login forms in your frontend.
    - Test user signup, login, and logout.
    - Verify that `auth.users` table in Supabase dashboard updates.
    - Check `public.profiles` for new profile entries.
2.  **Seeding Script:** Use `scripts/seed.ts` to create dummy users and data programmatically.

### Verifying RLS

1.  Log in as a user.
2.  Attempt to fetch data belonging to _another_ user (e.g., by directly querying with an assumed user ID if your client allows it, or by manipulating requests).
3.  Verify that RLS correctly prevents unauthorized access.
4.  In the Supabase Dashboard, use the "SQL Editor" to test queries as different roles (e.g., `authenticated`, `anon`).

### Supabase Studio

Utilize the Supabase Studio Dashboard (`https://supabase.com/dashboard/project/[YOUR_PROJECT_ID]/auth/users` for users, `.../editor` for tables) to:

- Monitor user registrations.
- Inspect database tables and RLS policies.
- View logs for authentication and database events.

## 6. Security Considerations

- **Never expose `SUPABASE_SERVICE_ROLE_KEY` on the client.**
- **Always apply RLS policies** to all tables containing user data.
- **Use strong password policies** (managed by Supabase Auth).
- **Be mindful of CORS** settings if your frontend is hosted on a different domain than your Supabase project (Supabase handles this by default for common scenarios).
