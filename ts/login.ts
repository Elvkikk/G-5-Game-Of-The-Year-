import { createMenu } from './game-preview.ts';
import '../scss/login.scss';

const logindiv = document.createElement('div');
logindiv.className = 'login-div';

const loginTitle = document.createElement('h2');
loginTitle.textContent = 'Logga in på ditt konto';
loginTitle.className = 'login-title';

const loginForm = document.createElement('form');
loginForm.className = 'login-form';
loginForm.id = 'login-form';

const usernameLabel = document.createElement('label');
usernameLabel.htmlFor = 'login-username';
usernameLabel.textContent = 'Användarnamn:';

const usernameInput = document.createElement('input');
usernameInput.className = 'login-username';
usernameInput.type = 'text';
usernameInput.id = 'login-username';
usernameInput.name = 'username';
usernameInput.required = true;

const submitButton = document.createElement('button');
submitButton.className = 'login-submit-btn';
submitButton.type = 'button';
submitButton.id = 'login-submit-btn';
submitButton.textContent = 'Logga in';

const footer = document.querySelector('footer');
if (footer) {
  document.body.insertBefore(logindiv, footer);
} else {
  document.body.appendChild(logindiv);
}
logindiv.appendChild(loginTitle);
logindiv.appendChild(loginForm);
loginForm.appendChild(usernameLabel);
loginForm.appendChild(usernameInput);
loginForm.appendChild(submitButton);

function saveUsernameToDb(username: string): void {
  const trimmed = username.trim();

  if (!trimmed) {
    alert('Användarnamn kan inte vara tomt eller ett blanksteg.');
    return;
  }

  const entry = {
    id: crypto.randomUUID(),
    username: trimmed,
    loggedInAt: new Date().toLocaleString(),
  };

  fetch('http://localhost:3001/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  })
    .then(() => {
      goToGamePreview(trimmed);
    })
    .catch(() => {
      console.warn('json-server inte tillgänglig.');
      goToGamePreview(trimmed);
    });
}

function goToGamePreview(username: string): void {
  logindiv.style.display = 'none';
  createMenu(function (config) {
    console.log(`${username} startar spelet i läge:`, config);
  });
}

// Action 1: Enter-tangenten i inputfältet
usernameInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    saveUsernameToDb(usernameInput.value);
  }
});

// Action 2: Klick på submit-knappen
submitButton.addEventListener('click', function () {
  saveUsernameToDb(usernameInput.value);
});