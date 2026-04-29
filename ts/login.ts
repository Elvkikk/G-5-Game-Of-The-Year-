import { createMenu } from './game-preview.ts';
import '../scss/login.scss';

interface LoggedInUser {
  id: string;
  username: string;
}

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

let isSavingUser = false;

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

async function saveUsernameToDb(username: string): Promise<void> {
  const trimmed = username.trim();

  if (!trimmed) {
    alert('Användarnamn kan inte vara tomt eller ett blanksteg.');
    return;
  }

  if (isSavingUser) {
    return;
  }

  isSavingUser = true;
  submitButton.disabled = true;

  try {
    const loggedInAt = new Date().toLocaleString();
    const existingRes = await fetch('http://localhost:3001/users');

    if (existingRes.ok) {
      const existingUsers = (await existingRes.json()) as Array<{ id: string; username: string }>;
      const existingUser = existingUsers.find((user) => user.username.toLowerCase() === trimmed.toLowerCase());

      if (existingUser) {
        await fetch(`http://localhost:3001/users/${existingUser.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ loggedInAt }),
        });

        goToGamePreview({ id: existingUser.id, username: existingUser.username });
        return;
      }
    }

    const entry = {
      id: `u_${Math.random().toString(36).substring(2, 11)}`, 
      username: trimmed,
      loggedInAt,
      highScore: 0,
      totalScore: 0,
      scores: [],
    };

    const postResponse = await fetch('http://localhost:3001/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
    const createdUser = await postResponse.json();

    goToGamePreview({ id: createdUser.id, username: createdUser.username });
  } catch {
    console.warn('json-server inte tillgänglig.');
    goToGamePreview({ id: `local_${crypto.randomUUID()}`, username: trimmed });
  } finally {
    isSavingUser = false;
    submitButton.disabled = false;
  }
}

function goToGamePreview(user: LoggedInUser): void {
  logindiv.style.display = 'none';
  createMenu(user, function () {});
}

// Action 1: Enter-tangenten i inputfältet
usernameInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter' && !event.repeat) { 
    event.preventDefault();
    saveUsernameToDb(usernameInput.value);
  }
});

// Action 2: Klick på submit-knappen
submitButton.addEventListener('click', function () {
  saveUsernameToDb(usernameInput.value);
});