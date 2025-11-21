// script_bienvenida.js
(function(){
  if (!document.getElementById('welcome-message')) return;

  const welcomeEl = document.getElementById('welcome-message');
  const nameEl = document.getElementById('user-name');
  const btnStart = document.getElementById('btn-start');

  function askForName(){
    const first = prompt('Por favor ingresa tu Nombre (First Name):') || '';
    const last = prompt('Por favor ingresa tu Apellido (Last Name):') || '';
    const trimmedFirst = first.trim();
    const trimmedLast = last.trim();

    if (!trimmedFirst && !trimmedLast){
      welcomeEl.textContent = 'Hola — no se proporciono nombre. Presiona Iniciar para volver a intentarlo.';
      nameEl.textContent = '';
      localStorage.removeItem('pf_user_fullname');
      return;
    }

    const full = (trimmedFirst + ' ' + trimmedLast).trim();
    localStorage.setItem('pf_user_fullname', full);
    renderName(full);
  }

  function renderName(full){
    welcomeEl.textContent = `Bienvenido/a, ${full}!`;
    nameEl.textContent = `Usuario: ${full}`;
  }

  const stored = localStorage.getItem('pf_user_fullname');
  if (stored){
    renderName(stored);
  } else {
    welcomeEl.textContent = 'Haz clic en "Iniciar" para introducir tu nombre y apellido.';
  }

  btnStart.addEventListener('click', () => {
    askForName();
  });
})();