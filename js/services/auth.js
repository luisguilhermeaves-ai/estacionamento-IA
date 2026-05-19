import { supabase } from '../lib/supabase.js';

export async function login(email, senha) {
  return supabase.auth.signInWithPassword({ email, password: senha });
}

export async function logout() {
  return supabase.auth.signOut();
}

export async function getUsuarioAtual() {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  return data.user;
}

export async function obterPerfilAtual() {
  const usuario = await getUsuarioAtual();
  if (!usuario) return null;

  const { data, error } = await supabase
    .from('perfis')
    .select('id, user_id, nome, email, tipo_usuario')
    .eq('user_id', usuario.id)
    .single();

  if (error) throw error;
  return data;
}

export async function verificarAutenticacao() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  if (!data.session) {
    window.location.href = '/login.html';
    return null;
  }
  return data.session;
}

export async function redirecionarPorPerfil() {
  const perfil = await obterPerfilAtual();
  if (!perfil) {
    window.location.href = '/login.html';
    return;
  }

  window.location.href =
    perfil.tipo_usuario === 'cliente' ? '/cliente/dashboard-cliente.html' : '/pages/dashboard.html';
}
