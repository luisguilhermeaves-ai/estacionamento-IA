import '../main.js';
import { login, redirecionarPorPerfil } from '../services/auth.js';
import { erro, aviso } from '../ui/alerts.js';

document.querySelector('#form-login').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const email = String(form.get('email') || '').trim();
  const senha = String(form.get('senha') || '').trim();

  if (!email || !senha) {
    await aviso('Campos obrigatórios', 'Informe e-mail e senha para entrar.');
    return;
  }

  try {
    const { error } = await login(email, senha);
    if (error) throw error;
    await redirecionarPorPerfil();
  } catch (error) {
    await erro('Não foi possível entrar', error.message);
  }
});
