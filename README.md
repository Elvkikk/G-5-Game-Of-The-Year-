# Group-5-Game-Of-The-Year-
A simple javascript game powered by typescript framework and scss along with vite 

<img width="3044" height="3964" alt="image" src="https://github.com/user-attachments/assets/0e70ac1b-aaa4-419d-9c53-76bfa1d5ad56" />


INSTRUKTIONER FÖR ATT KOMMA IGÅNG MED PROJEKTET:
Du behöver ladda ner:
`npm` `Node js`
Du behöver `git` för att kunna klona ner denna repo i din dator
```
npm install git
```
För mera information om git gå in på:
```
https://git-scm.com/
```
Glöm inte att konfigurera ditt git konto 

Här klonar du ner repot:
```
git clone https://github.com/Elvkikk/G-5-Game-Of-The-Year-.git
```
För att komma igång med Vite:
```
npm install vite@latest
```
För att starta servern:
``` 
npm run dev
```
För att starta TypeScript & SASS:
``` 
npm run build
```

KOMMENTERING SKER I SYFTE TILL KORT FÖRKLARING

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
- ReRoll (max 3)


Vad vi behöver:
välkomstsida, blir hälsad välkommen när man loggar in 
vid konto logga in/registrera mig (utan autentikation)
sedan välja nivå av spelet sedan får en förklaring av regler 
- varje mode har en egen funktion
- koppla mode till varandra


