// Dynamically create a login and register view

import '../scss/login.scss';
import { setupRegisterForm } from './local-storage.ts';

document.body.className = 'bodyLoginView';

export const mainContainer = document.createElement('div');
mainContainer.id = 'mainContainer';
mainContainer.className = 'mainContainer';
document.body.appendChild(mainContainer);

const RegisterOrLoginGreetingDiv = document.createElement('div');
RegisterOrLoginGreetingDiv.textContent = "Du kan antingen logga in eller registrera dig för att börja spela!";
RegisterOrLoginGreetingDiv.id = 'registerOrLoginGreetingDiv';
RegisterOrLoginGreetingDiv.className = 'registerOrLoginGreetingDiv';
RegisterOrLoginGreetingDiv.innerHTML = `
<h2>Välkommen Edward Bloom</h2>
<p>Vad vill du käka idag?</p>
`;
mainContainer.appendChild(RegisterOrLoginGreetingDiv);

const RegisterOrLoginContainerBefore = document.createElement('div');
RegisterOrLoginContainerBefore.id = 'registerOrLoginContainerBefore';
RegisterOrLoginContainerBefore.className = 'registerOrLoginContainerBefore';
mainContainer.appendChild(RegisterOrLoginContainerBefore);

const registerDivBefore = document.createElement('div');
registerDivBefore.innerHTML = 
`<button id="registerButton">Registrera dig för att börja spela!</button>`;
registerDivBefore.id = 'registerDivBefore';
registerDivBefore.className = 'registerDivBefore';
RegisterOrLoginContainerBefore.appendChild(registerDivBefore);

// Create login and register buttons
const loginDivBefore = document.createElement('div');
loginDivBefore.innerHTML = 
`<button id="loginButton">Logga in för att börja spela!</button>`;
loginDivBefore.id = 'loginDivBefore';
loginDivBefore.className = 'loginDivBefore';
RegisterOrLoginContainerBefore.appendChild(loginDivBefore);

// Create the login and register forms
const RegisterAndLoginContainerAfter = document.createElement('div');
RegisterAndLoginContainerAfter.id = 'registerAndLoginContainerAfter';
RegisterAndLoginContainerAfter.className = 'registerAndLoginContainerAfter';
mainContainer.appendChild(RegisterAndLoginContainerAfter);

// Create the register form
const registerDivAfter = document.createElement('div');
registerDivAfter.id = 'registerDivAfter';
registerDivAfter.className = 'registerDivAfter';
registerDivAfter.innerHTML = `
    <h2 class="registerTitle">Registrera ditt konto</h2>
    <form id="registerForm">
    <!--fornanm, efternamn, email, användarnamn, lösenord-->
    <label for="firstName">Förnamn:</label>
    <input type="text" id="firstName" name="newFirstName" required />
    <br />
    <label for="lastName">Efternamn:</label>
    <input type="text" id="lastName" name="newLastName" required />
    <br />
    <label for="newEmail">E-post:</label>
    <input type="email" id="newEmail" name="newEmail" required />
    <br />
    <label for="newUsername">Användarnamn:</label>
    <input type="text" id="newUsername" name="newUsername" required />
    <br />
    <label for="newPassword">Lösenord:</label>
    <input type="password" id="newPassword" name="newPassword" required />
    <br />
    <label for="newPasswordConfirm">Bekräfta lösenord:</label>
    <input type="password" id="newPasswordConfirm" name="newPasswordConfirm" required />
    <br />
    <button type="submit">Registrera</button>
    </form>
    `;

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

// Kontrollera att 
function validatePasswordMatch() {
  const passwordInput = document.getElementById('newPassword') as HTMLInputElement;
  const confirmPasswordInput = document.getElementById('newPasswordConfirm') as HTMLInputElement;
  
  if (passwordInput.value !== confirmPasswordInput.value) {
    confirmPasswordInput.setCustomValidity("Lösenorden matchar inte.");
  } else {
    confirmPasswordInput.setCustomValidity("");
  }
}

const loginDivAfter = document.createElement('div');
loginDivAfter.id = 'loginDivAfter';
loginDivAfter.className = 'loginDivAfter';
loginDivAfter.innerHTML = `
      <h2 class="loginTitle">Logga in</h2>
      <form id="loginForm">
        <label for="username">Användarnamn:</label>
        <input type="text" id="username" name="username" required />
        <br />
        <label for="password">Lösenord:</label>
        <input type="password" id="password" name="password" required />
        <br />
        <button type="submit">Logga in</button>
      </form>
    `;

function loginBtn() {
  document.getElementById('loginButton')?.addEventListener('click', () => {
    loginDivBefore.replaceWith(loginDivAfter);
    loginDivAfter.style.transform = 'rotateX(90deg)';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        loginDivAfter.style.transform = 'rotateX(0deg)';
      });
    });
  });
}

// Go back button
function bacButton() {
  const backButton = document.createElement('button');
  backButton.textContent = 'Tillbaka';
  backButton.id = 'backButton';
  backButton.className = 'backButton';
  mainContainer.appendChild(backButton);

  backButton.addEventListener('click', () => {
    if (document.getElementById('registerDivAfter')) {
      registerDivAfter.replaceWith(registerDivBefore);
    }
    if (document.getElementById('loginDivAfter')) {
      loginDivAfter.replaceWith(loginDivBefore);
    }
    backButton.remove();
  });
}

registerBtn();
loginBtn();
bacButton();

// Wire up password match validation
const newPasswordConfirmInput = document.getElementById('newPasswordConfirm') as HTMLInputElement;
newPasswordConfirmInput.addEventListener('input', validatePasswordMatch);

// Event listeners for form submissions - for demonstration purposes, we will just log the input values to the console
const loginForm = document.getElementById('loginForm') as HTMLFormElement;
loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = (document.getElementById('username') as HTMLInputElement).value;
  const password = (document.getElementById('password') as HTMLInputElement).value;
  console.log(`Användarnamn: ${username}, Lösenord: ${password}`); 
});

const registerForm = document.getElementById('registerForm') as HTMLFormElement;
registerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const firstName = (document.getElementById('firstName') as HTMLInputElement).value;
  const lastName = (document.getElementById('lastName') as HTMLInputElement).value;
  const email = (document.getElementById('newEmail') as HTMLInputElement).value;
  const username = (document.getElementById('newUsername') as HTMLInputElement).value;
  const password = (document.getElementById('newPassword') as HTMLInputElement).value;
  console.log(`Förnamn: ${firstName}, Efternamn: ${lastName}, E-post: ${email}, Användarnamn: ${username}, Lösenord: ${password}`);
});



