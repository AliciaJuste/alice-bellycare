// scripts/seed.ts
import { supabase } from '../src/lib/supabase/client';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { config } from '../src/lib/config';

async function seed() {
  console.log('Starting seeding process...');

  try {
    // 1. Sign up a new dummy user
    const dummyEmail = `seed_user_\${Date.now()}@example.com`;
    const dummyPassword = 'password123';

    console.log(`Attempting to sign up user: \${dummyEmail}`);
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: dummyEmail,
      password: dummyPassword,
    });

    if (signUpError) {
      console.error('Error signing up dummy user:', signUpError.message);
      // If user already exists, try to sign in to get their session
      if (signUpError.message.includes('already registered')) {
        console.log('User already registered, attempting to sign in...');
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: dummyEmail,
          password: dummyPassword,
        });
        if (signInError) {
          console.error('Error signing in dummy user:', signInError.message);
          return;
        }
        console.log('Signed in existing dummy user.');
        // Set session for subsequent inserts
        // Note: For RLS to work, the session needs to be active.
        // However, for seeding, we might need a privileged client if RLS is too restrictive initially.
        // For simplicity here, we'll assume default RLS setup allows inserts by authenticated user.
        // If issues arise, consider creating an admin client or adjusting RLS policies temporarily.
        // For this task, we will assume the RLS policies created allow the signed up user to insert their own data.
      } else {
        return; // Exit if other sign up error
      }
    } else if (signUpData.user) {
      console.log(`Successfully signed up user: \${signUpData.user.id}`);
      // For the newly signed-up user, Supabase Auth automatically manages the session.
      // We don't need to manually set it here for subsequent operations IF they use the same client.
    } else {
      console.error('Sign up data is empty and no error. This should not happen.');
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      console.error('Could not retrieve user after sign up/in.');
      return;
    }

    const userId = user.id;
    console.log(`Proceeding with user ID: \${userId}`);

    // 2. Insert a few records for that user into meals, symptoms, and lifestyle_factors
    console.log('Inserting meal records...');
    const { error: mealsError } = await supabase.from('meals').insert([
      {
        user_id: userId,
        description: 'Desayuno: Tostadas con aguacate y café',
        type: 'Breakfast',
        occurred_at: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
      }, // 3 hours ago
      {
        user_id: userId,
        description: 'Almuerzo: Ensalada de pollo con quinoa',
        type: 'Lunch',
        occurred_at: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
      }, // 1 hour ago
      {
        user_id: userId,
        description: 'Cena: Pasta integral con verduras',
        type: 'Dinner',
        occurred_at: new Date().toISOString(),
      }, // Now
    ]);

    if (mealsError) {
      console.error('Error inserting meals:', mealsError.message);
    } else {
      console.log('Successfully inserted meal records.');
    }

    console.log('Inserting symptom records...');
    const { error: symptomsError } = await supabase.from('symptoms').insert([
      {
        user_id: userId,
        type: 'Hinchazón',
        intensity: 'Low',
        occurred_at: new Date(Date.now() - 2.5 * 3600 * 1000).toISOString(),
      },
      {
        user_id: userId,
        type: 'Acidez',
        intensity: 'Medium',
        occurred_at: new Date(Date.now() - 0.5 * 3600 * 1000).toISOString(),
      },
    ]);

    if (symptomsError) {
      console.error('Error inserting symptoms:', symptomsError.message);
    } else {
      console.log('Successfully inserted symptom records.');
    }

    console.log('Inserting lifestyle factor records...');
    const { error: lifestyleError } = await supabase.from('lifestyle_factors').insert([
      {
        user_id: userId,
        type: 'Stress',
        value: 'Medium',
        occurred_at: new Date(Date.now() - 10 * 3600 * 1000).toISOString(),
      },
      {
        user_id: userId,
        type: 'Sleep',
        value: '7.5 hours',
        occurred_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
      },
    ]);

    if (lifestyleError) {
      console.error('Error inserting lifestyle factors:', lifestyleError.message);
    } else {
      console.log('Successfully inserted lifestyle factor records.');
    }

    console.log('Seeding process completed successfully!');
  } catch (error: any) {
    console.error('An unexpected error occurred during seeding:', error.message);
  } finally {
    // Optionally sign out the dummy user if you don't want to leave them logged in
    // await supabase.auth.signOut();
    // console.log('Dummy user signed out.');
  }
}

seed();
