import { supabase } from './supabase.js';

export async function register(name, phone, email, password, role) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name,
        phone: phone,
        role: role
      }
    }
  });

  if (error) throw error;
  return data;
}

export async function login(email, password) {
  return await supabase.auth.signInWithPassword({
    email,
    password
  });
}

export async function logout() {
  return await supabase.auth.signOut();
}

