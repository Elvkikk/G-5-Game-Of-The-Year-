// Dynamically create a login and register view
document.body.className = 'bodyLoginVggiew';

const mainContainer = document.createElement('div');
mainContainer.id = 'mainContainer';
mainContainer.className = 'mainContainer';

const loginOrRegisterGreetingDiv = document.createElement('div');
loginOrRegisterGreetingDiv.id = 'loginOrRegisterGreetingDiv';
loginOrRegisterGreetingDiv.className = 'loginOrRegisterGreetingDiv';
loginOrRegisterGreetingDiv.innerHTML = `
<h1>Välkommen till vår webbplats!</h1>
<p>Vänligen logga in eller registrera dig för att fortsätta.</p>
`;
const loginOrRegisterContainerBefore = document.createElement('div');
loginOrRegisterContainerBefore.id = 'loginOrRegisterContainerBefore';
loginOrRegisterContainerBefore.className = 'loginOrRegisterContainerBefore';

// Create login and register buttons
const loginDivBefore = document.createElement('div');
loginDivBefore.id = 'loginDivBefore';
loginDivBefore.className = 'loginDivBefore';
const loginButton = document.createElement('button');  
loginButton.textContent = 'Logga in';
loginButton.id = 'loginButton';
loginButton.className = 'loginButton';
// Event listener to toggle between login and register views
loginButton.addEventListener('click', () => {
    loginDivBefore.replaceWith(loginDivAfter);
});
loginDivBefore.appendChild(loginButton);

const registerDivBefore = document.createElement('div');
registerDivBefore.id = 'registerDivBefore';
registerDivBefore.className = 'registerDivBefore';
const registerButton = document.createElement('button');
registerButton.textContent = 'Registrera';
registerButton.id = 'registerButton';
registerButton.className = 'registerButton';
// Event listener to toggle between login and register views
registerButton.addEventListener('click', () => {
    registerDivBefore.replaceWith(registerDivAfter);
});
registerDivBefore.appendChild(registerButton);

// Append 
document.body.appendChild(mainContainer);
mainContainer.appendChild(loginOrRegisterGreetingDiv);
mainContainer.appendChild(loginOrRegisterContainerBefore);
loginOrRegisterContainerBefore.appendChild(loginDivBefore);
loginOrRegisterContainerBefore.appendChild(registerDivBefore);

// Create the login and register forms
const loginAndRegisterContainerAfter = document.createElement('div');
loginAndRegisterContainerAfter.id = 'loginAndRegisterContainerAfter';
loginAndRegisterContainerAfter.className = 'loginAndRegisterContainerAfter';
mainContainer.appendChild(loginAndRegisterContainerAfter);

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


// Create the register form
const registerDivAfter = document.createElement('div');
registerDivAfter.id = 'registerDivAfter';
registerDivAfter.className = 'registerDivAfter';
registerDivAfter.innerHTML = `
  <h2 class="registerTitle">Registrera ditt konto</h2>
  <form id="registerForm">
    <label for="newUsername">Användarnamn:</label>
    <input type="text" id="newUsername" name="newUsername" required />
    <br />
    <label for="newPassword">Lösenord:</label>
    <input type="password" id="newPassword" name="newPassword" required />
    <br />
    <button type="submit">Registrera</button>
  </form>
`;

// Replace the old divs with the new ones
loginDivBefore.replaceWith(loginDivAfter);
registerDivBefore.replaceWith(registerDivAfter);

// Event listeners for form submissions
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
  const newUsername = (document.getElementById('newUsername') as HTMLInputElement).value;
  const newPassword = (document.getElementById('newPassword') as HTMLInputElement).value;
  console.log(`Nytt användarnamn: ${newUsername}, Nytt lösenord: ${newPassword}`);
});

// Event listeners to toggle between login and register views
loginButton.addEventListener('click', () => {
    if (loginDivBefore.parentElement) { 
        loginDivBefore.remove(); // Remove the old login div
        loginDivBefore.replaceWith(loginDivAfter);
    } else {
        loginDivAfter.replaceWith(loginDivBefore);
    }
});

registerButton.addEventListener('click', () => {
    if (registerDivBefore.parentElement) {
        registerDivBefore.remove(); // Remove the old register div
        registerDivBefore.replaceWith(registerDivAfter);
    } else {
        registerDivAfter.replaceWith(registerDivBefore);
    }
});

export {}; // Ensure this file is treated as a module