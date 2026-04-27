import './login.ts';
import './local-storage.ts';
import { initEasyModeDiceRoll } from './game-preview.ts';

function renderRoute() {
	const inEasyMode = window.location.hash === '#game-preview';
	const loginContainer = document.querySelector('.register-and-login-div-container') as HTMLElement | null;

	if (inEasyMode) {
		if (loginContainer) loginContainer.style.display = 'none'; // Hide login/register view when in easy mode
		initEasyModeDiceRoll();
		return;
	}

	const app = document.getElementById('app');
	if (app) app.innerHTML = '';
	if (loginContainer) loginContainer.style.display = 'flex'; // Show login/register view when not in easy mode
}

window.addEventListener('hashchange', renderRoute); // Listen for hash changes to update the view
renderRoute();
