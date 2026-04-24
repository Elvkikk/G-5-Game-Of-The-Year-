export function setupRegisterForm() {
    const registerForm = document.getElementById('register-form') as HTMLFormElement | null;

    if (registerForm) {
    registerForm.addEventListener('submit', function(event) {
    // Förhindra att sidan laddas om när formuläret skickas
    event.preventDefault();

    // Hämta alla värden från inmatningsfälten i formuläret
    const firstName = (document.getElementById('firstName') as HTMLInputElement).value;
    const lastName = (document.getElementById('lastName') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const username = (document.getElementById('register-username') as HTMLInputElement).value;
    const password = (document.getElementById('register-password') as HTMLInputElement).value;
    const passwordConfirm = (document.getElementById('passwordConfirm') as HTMLInputElement).value;

    // Enkel validering för lösenord
    if (password !== passwordConfirm) {
        alert("*obs! Lösenorden matchar inte. Vänligen försök igen.");
        return;
    }

    // Skapa användarobjektet
    const newUser = {
        id: crypto.randomUUID(), // Unikt ID
        firstName: firstName,
        lastName: lastName,
        email: email,
        username: username,
        password: password, 
        score: 0, // Startpoäng
        highScore: 0, // Start high score
        joinedAt: new Date().toLocaleString()
    };

    // Spara till Local Storage
    saveUserToLocalStorage(newUser);

    // Spara till db.json via json-server
    fetch('http://localhost:3001/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    }).catch(() => console.warn('json-server inte tillgänglig, användaren sparades bara i localStorage.'));

    // Töm formuläret och ge feedback
    registerForm.reset();
    alert("Registrering lyckades!");
    });
    }
}

// Hjälpfunktion för att hantera listan i Local Storage
function saveUserToLocalStorage(user: { id: string; firstName: string; lastName: string; email: string; username: string; password: string; score: number; highScore: number; joinedAt: string }) {
    // Hämta befintlig lista eller skapa en tom array
    const users = JSON.parse(localStorage.getItem('users') || '[]') as { id: string; firstName: string; lastName: string; email: string; username: string; password: string; score: number; highScore: number; joinedAt: string }[];
    
    // Lägg till den nya användaren
    users.push(user);
    
    // Spara tillbaka till Local Storage
    localStorage.setItem('users', JSON.stringify(users));
}