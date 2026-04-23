// Dynamically create a login and register view

import '../scss/login.scss';
import { setupRegisterForm } from './local-storage.ts';

function showGreetingView() {
  document.querySelector('.greeting-div')?.setAttribute('style', 'display: flex;');
  document.querySelector('.register-or-login-div')?.setAttribute('style', 'display: flex;');
  document.querySelector('.register-form-div')?.setAttribute('style', 'display: none;');
  document.querySelector('.login-form-div')?.setAttribute('style', 'display: none;');
}

function registerBtn() {
  document.getElementById('registerButton')?.addEventListener('click', () => {
    registerDivBefore.replaceWith(registerDivAfter);
    setupRegisterForm();
    registerDivAfter.style.transform = 'rotateY(90deg)';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        registerDivAfter.style.transform = 'rotateY(0deg)';
      });
    });
  });
}

function showLoginFormView() {
  document.querySelector('.greeting-div')?.setAttribute('style', 'display: none;');
  document.querySelector('.register-or-login-div')?.setAttribute('style', 'display: none;');
  document.querySelector('.login-form-div')?.setAttribute('style', 'display: flex;');
}


function registerBtn() {
  document.querySelector('#register-button')?.addEventListener('click', () => {
    showRegisterFormView();
  });
}


function loginBtn() {
  document.querySelector('#login-button')?.addEventListener('click', () => {
    showLoginFormView();
  });
}

// Go back button
function backBtnRegisterForm() {
  const backBtnRegisterForm = document.querySelector('#register-form-back-btn');
  backBtnRegisterForm?.addEventListener('click', () => {
    showGreetingView();
  });
}

function backBtnloginForm () {
  const backBtnLoginForm = document.querySelector('#login-back-btn');
  backBtnLoginForm?.addEventListener('click', () => {
    showGreetingView();
});
}

function setupLoginForm() {
  const loginForm = document.querySelector('#login-form') as HTMLFormElement | null;
  if (!loginForm) return;

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const username = (document.getElementById('username') as HTMLInputElement | null)?.value.trim() ?? '';
    const password = (document.getElementById('password') as HTMLInputElement | null)?.value ?? '';

    const ok = isLoggedIn(username, password);
    if (!ok) {
      alert('Fel anvandarnamn eller losenord.');
    }
  });
}

setupRegisterForm();
registerBtn();
loginBtn();
backBtnRegisterForm();
backBtnloginForm();
setupLoginForm();
showGreetingView();

export function isLoggedIn(username: string, password: string): boolean { 
  const users = JSON.parse(localStorage.getItem('users') || '[]') as Array<{ username: string; password: string }>;
  const match = users.some((u) => u.username === username && u.password === password);

  if (match) {
    window.location.hash = 'mode-easy';
    return true;
  }

  return false;
}


const registerForm = document.getElementById('registerForm') as HTMLFormElement;
registerForm?.addEventListener('submit', (event) => {
  event.preventDefault();
});



