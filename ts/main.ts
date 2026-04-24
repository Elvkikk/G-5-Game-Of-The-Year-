import './login.ts';
import './local-storage.ts';
import { initGamePreview } from './game.ts';

function renderApp() {
	// Keep legacy links from old easy-mode route from affecting current UI.
	if (window.location.hash === '#mode-easy') {
		history.replaceState(null, '', window.location.pathname + window.location.search);
	}

	const app = document.getElementById('app');
	if (app) initGamePreview();

	const loginContainer = document.querySelector('.register-and-login-div-container') as HTMLElement | null;
	if (loginContainer) loginContainer.style.display = 'flex';
}

renderApp();
