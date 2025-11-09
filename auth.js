
// auth.js (demo-auth localStoragella)
const AUTH_KEY = 'autohaukka:authEmail';

export const auth = {
  get email(){ return localStorage.getItem(AUTH_KEY); },
  get isAuthed(){ return !!localStorage.getItem(AUTH_KEY); },
  login(email){ localStorage.setItem(AUTH_KEY, email); renderAuthUI(); },
  logout(){ localStorage.removeItem(AUTH_KEY); renderAuthUI(); }
};

export function renderAuthUI(){
  const btn = document.getElementById('authBtn');
  const authOnly = document.querySelectorAll('[data-auth-only]');

  if (auth.isAuthed) {
    btn && (btn.textContent = `Kirjaudu ulos (${auth.email})`);
    authOnly.forEach(el => el.hidden = false);
  } else {
    btn && (btn.textContent = 'Kirjaudu');
    authOnly.forEach(el => el.hidden = true);
  }
}


// Sivukohtainen kytkentä
export function wireAuthUI(){
  const authBtn = document.getElementById('authBtn');
  const loginDialog = document.getElementById('loginDialog');
  const loginForm = document.getElementById('loginForm');
  const loginEmail = document.getElementById('loginEmail');
  const loginCancel = document.getElementById('loginCancel');

  if (!authBtn) return;

  authBtn.addEventListener('click', () => {
    if (auth.isAuthed) {
      auth.logout();
      alert('Uloskirjauduttu.');
    } else {
      loginDialog?.showModal();
      loginEmail?.focus();
    }
  });

  loginCancel?.addEventListener('click', () => loginDialog?.close());

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginEmail?.value.trim();
    if (!email) return;
    auth.login(email);
    loginDialog?.close();
    alert('Kirjautuminen onnistui (demo).');
  });

  renderAuthUI();
}
