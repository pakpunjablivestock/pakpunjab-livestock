import { supabase } from './supabase.js';

export async function register(name, phone, email, password, role) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password
  });

  if (error) throw error;

  const { error: profileError } = await supabase
    .from('profiles')
    .insert({
      id: data.user.id,
      full_name: name,
      phone: phone,
      role: role
    });

  if (profileError) throw profileError;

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
