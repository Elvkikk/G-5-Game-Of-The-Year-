// Dynamically create a login and register view

import '../scss/login.scss';
import { setupRegisterForm } from './local-storage.ts';

function showGreetingView() {
  document.querySelector('.greeting-div')?.setAttribute('style', 'display: flex;');
  document.querySelector('.register-or-login-div')?.setAttribute('style', 'display: flex;');
  document.querySelector('.register-form-div')?.setAttribute('style', 'display: none;');
  document.querySelector('.login-form-div')?.setAttribute('style', 'display: none;');
}

function showRegisterFormView() {
  document.querySelector('.greeting-div')?.setAttribute('style', 'display: none;');
  document.querySelector('.register-or-login-div')?.setAttribute('style', 'display: none;');
  document.querySelector('.register-form-div')?.setAttribute('style', 'display: flex;');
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

setupRegisterForm();
registerBtn();
loginBtn();
backBtnRegisterForm();
backBtnloginForm();
showGreetingView();




