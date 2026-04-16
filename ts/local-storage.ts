function saveUserData(name, email, password, score, highScore) {
// Hämta befintliga användare från localStorage eller skapa en tom lista om ingen finns
  const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

// Skapa en ny användare med ett unikt ID och nuvarande datum
  const newUser = {
    id: crypto.randomUUID(), // Generera ett unikt ID för användaren
    name: name,
    email: email,
    password: password,
    score: score,
    highScore: highScore,
    joinedAt: new Date().toLocaleString() // Lägg till en timestamp för när användaren skapades
  };

  // Lägg till den nya användaren i vår lokala lista
  existingUsers.push(newUser);

  // Spara den uppdaterade listan tillbaka till localStorage
  localStorage.setItem('users', JSON.stringify(existingUsers));

  console.log("Användare sparad:", newUser);
  return newUser;
}

// 
saveUserData("Edward Bloom", "edward-bloom@emat.com", "Ost30%-Beer6%", 0, 0);