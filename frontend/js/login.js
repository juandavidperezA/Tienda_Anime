import {api, session} from './api.js';

const loginForm = document.querySelector('#login-form');
const notice = document.querySelector('.login-panel .notice');
notice.setAttribute('role', 'status');
notice.textContent = new URLSearchParams(location.search).has('expired')
    ? 'Tu sesión venció. Inicia sesión nuevamente.' : 'Accede con tu cuenta.';
loginForm.querySelector('button').disabled = false;
const registerButton = document.querySelector('#register');
registerButton.disabled = false;
registerButton.textContent = 'Crear una cuenta';

// Compatible con el index.html actual: el formulario se incorpora desde JS.
registerButton.insertAdjacentHTML('afterend', `
  <form id="register-form" hidden>
    <label>Nombre<input name="nombre" maxlength="150" autocomplete="name" required></label>
    <label>Identificación<input name="numeroIdentificacion" maxlength="50" required></label>
    <label>Fecha de nacimiento<input name="fechaNacimiento" type="date" required></label>
    <label>Correo<input name="email" type="email" maxlength="254" autocomplete="email" required></label>
    <label>Contraseña<input name="password" type="password" minlength="12" maxlength="72" autocomplete="new-password" required></label>
    <button>Registrar cuenta</button>
  </form>
`);
const registerForm = document.querySelector('#register-form');
registerButton.addEventListener('click', () => {
    registerForm.hidden = !registerForm.hidden;
    loginForm.hidden = !registerForm.hidden;
    registerButton.textContent = registerForm.hidden ? 'Crear una cuenta' : 'Volver al inicio de sesión';
    notice.textContent = registerForm.hidden ? 'Accede con tu cuenta.' : 'Completa tus datos. Contraseña de 12 a 72 caracteres.';
});
// Los enlaces antiguos de demostración ahora requieren una sesión real.
document.querySelectorAll('.login-panel a[href*="store.html"]').forEach(link => {
    link.href = 'store.html';
    link.hidden = true;
});

loginForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!loginForm.reportValidity()) return;
    const button = loginForm.querySelector('button');
    button.disabled = true;
    try {
        const body = Object.fromEntries(new FormData(loginForm));
        body.email = body.email.trim().toLowerCase();
        session.save(await api.auth.login(body));
        location.assign('store.html');
    } catch (error) { notice.textContent = error.message; }
    finally { button.disabled = false; }
});

registerForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!registerForm.reportValidity()) return;
    const button = registerForm.querySelector('button');
    button.disabled = true;
    try {
        const body = Object.fromEntries(new FormData(registerForm));
        body.nombre = body.nombre.trim();
        body.numeroIdentificacion = body.numeroIdentificacion.trim();
        body.email = body.email.trim().toLowerCase();
        const today = new Date();
        const todayText = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');
        if (body.fechaNacimiento >= todayText) throw Error('La fecha de nacimiento debe ser anterior a hoy.');
        await api.auth.register(body);
        registerForm.reset();
        registerForm.hidden = true;
        loginForm.hidden = false;
        registerButton.textContent = 'Crear una cuenta';
        loginForm.elements.email.value = body.email;
        notice.textContent = 'Cuenta creada. Ya puedes iniciar sesión.';
    } catch (error) { notice.textContent = error.message; }
    finally { button.disabled = false; }
});

