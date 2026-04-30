<img width="3840" height="2400" alt="image" src="https://github.com/user-attachments/assets/87e8a811-c96b-417e-8590-22b2a9bf5ec3" />

<<<<<<< HEAD
INSTRUKTIONER FÖR ATT KOMMA IGÅNG MED PROJEKTET: Du behöver ladda ner `Nodejs` från den officiell hemsidan https://nodejs.org/en  Du behöver git för att kunna klona ner denna repo i din dator

```
npm install git
```
För mer information och vägledning besök gärna git officiella hemsidan och läs på referens

```
=======

INSTRUKTIONER FÖR ATT KOMMA IGÅNG MED PROJEKTET: Du behöver ladda ner `Nodejs` från den officiell hemsidan https://nodejs.org/en  Du behöver git för att kunna klona ner denna repo i din dator

```
npm install git
```
För mer information och vägledning besök gärna git officiella hemsidan och läs på referens

```
>>>>>>> group5
https://git-scm.com/
```

Klona repo

```
git clone https://github.com/Elvkikk/G-5-Game-Of-The-Year-.git
```
Depenedcies
```
npm install
```
För att få både server och hemsidan att funka på en och samma command vi jobbat med `concurrently` ett sätt för npm att köra flera kommander samtidig

Global eller lokalt 
```
npm i -g concurrently
```
```
npm i -D concurrently
```
Komma igång med både server och hemsidan 
```
npm run dev
```
Vite är våran bundler 

```
npm install vite@latest
```

För att komma igång med vite och typescript
```
npm run build
```


REGLER:

Vid par får man minus de poängen tärningarna visar
Vid par 3 gånger nollställs poängen (*IF sats)
Vid par då poängen är över 50 så adderas poäng och om man slår par 3 gånger i rad så nollställs poängen
Vid tryck av tärning visar vems tur det är, border över nästa spelares tur
Visar näst på tur först till 50 vinner (om numret är över 50 så blir det minus vid slagen)
Historik på tärningarna de kastat/ poängen de fått

Highscore lista
Inloggningsformulär
GameOver screen
LocalStorage
WinBonus
ScoreCount (tärning kast)
GameMode (antal tärningar/svårighet)
ReRoll (max 3)
Vad vi behöver: välkomstsida, blir hälsad välkommen när man loggar in vid konto logga in/registrera mig (utan autentikation) sedan välja nivå av spelet sedan får en förklaring av regler

varje mode har en egen funktion
koppla mode till varandra
