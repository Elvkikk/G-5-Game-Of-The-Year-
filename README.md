# G-5-Game-Of-The-Year-
A simple javascript game powered by typescript framework and scss along with vite 

MULTIPLAYER:
Player 1 - fredrik
Player 2 - En funktion, randomize nummer 

Man kan välja 1-1, 
Bot-mot-Player eller mot kompisen bredvid 

REGLER:
- Vid par får man minus de poängen tärningarna visar 
- Vid par 3 gånger nollställs poängen (*IF sats)
- Vid par då poängen är över 50 så adderas poäng och om man slår par 3 gånger i rad så
nollställs poängen
- Vid tryck av tärning visar vems tur det är, border över nästa spelares tur
- Visar näst på tur först till 50 vinner (om numret är över 50 så blir det minus vid slagen)

Historik på tärningarna de kastat/ poängen de fått

- Highscore lista
- Inloggningsformulär 
- GameOver screen
- LocalStorage
- WinBonus
- ScoreCount (tärning kast)
- GameMode (antal tärningar/svårighet)

SCSS, Json, TypeScript

Uppdelning av kod, ta hjälp av varandra om man kör fast 


Mappstruktur 
Namngivning (filer, mappar och funktioner/variabler)
Konvention kring kommentering (KOMMENTERING SKER I SYFTE TILL KORT FÖRKLARING)
Information om hur projektet byggs och körs

https://www.figma.com/design/uG6QUZ6Zi1WBKJkJCS4Yra/Untitled?node-id=0-1&m=dev&t=7aMIE3kmhIhlUAb6-1 


träningarna ska vara i databas sen tas det random från databasen vilket nummer man får på skärmen 
re roll (max 3)

vad vi behöver:
välkomstsida, blir hälsad välkommen när man loggar in 
vid konto logga in/registrera mig (utan autentikation)
sedan välja nivå av spelet sedan får en förklaring av regler 
- varje nivå har en egen funktion
- koppla nivåerna till varandra
man måste klara nivå 1 för att ta sig vidare 
