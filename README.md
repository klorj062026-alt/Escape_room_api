# ESCAPEROOM API

Dette er en REST api som skal la deg booke escape rom, med visse kriterier. Med en innebygd feilhåndtering som gir feilmeldinger når kriteriene ikke blir møtt.

## Programmer som er blitt brukt:

Node.js, Express, Sequelize, Microsoft SQL Server og Zod

## Installasjon

1. Klon prosjektet(git clone https://github.com/brukernavn/repo-navn.git)
   og gå inn i mappen:

2. Installer pakkene(npm install):

3. Lag en tom database i SQL Server (for eksempel `EscapeRoomDb`).

4. Kopier `.env.example` til `.env` og fyll inn dine egne verdier for `DB_NAME`, `DB_USER` og `DB_PASSWORD`. `DB_NAME` må være navnet på databasen fra punkt 3.

## Oppstart.

Start server med:

npm run dev

Serveren kjører på `http://localhost:3000`. Første gang du starter den, lages tabellene `Rooms` og `Bookings` automatisk i databasen.

## Endepunkter.

Det er 9 endepunkt i oppgaven:

| `GET /api/rooms` | Henter alle escape rooms |
| `GET /api/rooms/:id` | Henter ett escape room, 404 hvis det ikke finnes |
| `POST /api/rooms` | Oppretter et nytt escape room, 400 hvis dataen er ugyldig |
| `PUT /api/rooms/:id` | Oppdaterer et escape room, 400 ved ugyldig data og 404 hvis det ikke finnes |
| `DELETE /api/rooms/:id` | Sletter et escape room, 404 hvis det ikke finnes |
| `GET /api/bookings` | Henter alle bookinger |
| `GET /api/bookings/:id` | Henter én booking, 404 hvis den ikke finnes |
| `POST /api/bookings` | Oppretter en booking. 400 ved ugyldig data eller for mange spillere, 404 hvis rommet ikke finnes og 409 hvis rommet allerede er booket på det tidspunktet |
| `DELETE /api/bookings/:id` | Sletter en booking, 404 hvis den ikke finnes |

## Validering og feilhåndtering.

Data som blir sendt inn til API-en blir validert av ZOD før den blir lagret.

**Escape rooms**

- `name`: tekst på minst 2 tegn
- `description`: tekst, kan ikke være tom
- `difficulty`: heltall mellom 1 og 5
- `duration`: tall større enn 0
- `maxPlayers`: heltall større enn 0

**Bookinger**

- `roomId`: heltall større enn 0, og rommet må finnes
- `customerName`: tekst på minst 2 tegn
- `numberOfPlayers`: heltall større enn 0, og kan ikke overstige `maxPlayers` for rommet
- `bookingDate`: gyldig dato

Et rom kan ikke bookes to ganger på samme tidspunkt.

Hvis de oppfyller, eller ikke oppfyller kriteriene, så kommer det statuskoder(i postman) og av og til feilmelding.

## Fremgangsmåte:

1.Sette opp databasen:
Installerte express, sequelize, tedious, zod og dotenv, nodemon gjennom terminalen
Satte opp en database i SQL server studio som heter EscapeRoomDb

Fant denne på nettet som satte opp alle mappene jeg trengte i vs-code:

"mkdir src\config, src\models, src\routes, src\controllers, src\validators, src\middleware
New-Item src\app.js, server.js, .env, .env.example, .gitignore, README.md"

fikset opp i package.json(type: "module" for å hjelpe import syntaxen og "dev": "nodemon server.js" for å starte opp nodemon ved run dev kommandoen i terminalen)

2.Få serveren til å kjøre:

koblet server.js og app.js sammen og fikk den til å lytte til porten.
"app.listen()"

Deretter .env med databaseinfoen
Koble det inn i database.js

deretter laget jeg modellene(bookings og room.js og koblet de sammen in index.js inne i models mappen)

3.ZOD:

Zod sjekker at dataen som kommer fra api-en stemmer før den blir tatt i bruk, for eksempel i validatorene.

4.Controllers og routes:
Satte opp alle funksjonene, koblet de til routene og testet de i Postman.

5.Satte opp reglene for bookingene:
Inne i CreateBooking, ved hjelp av en god del if-statements og metoder, satte jeg opp noen kriterier for booking(Rommet må finnes, antall spillere og ingen dobbeltbooking)

6.Sequelize:
sync() inne i server.js
Først sequelizeEscapeRoomDB.authenticate() som sjekker inloggingen fra .env
Så .then() pluss kode som kjører hvis authenticate funket
Så Sync() som lager nye tabeller

Feilhåndtering:

Oppgaven ba om å gjøre feilhåndtering på en "ryddig" måte. Derfor velger jeg å samle alle feilhåndteringene i "en" funksjon/fil som tar seg av noen av feilene. Det ligger i middleware og heter errorHandler.js
Funksjonen har 4 parametere(err for å vise at det er en error funksjon, de vanlige req og res, og next(som nå blir puttet inn som en tredje parameter i de andre funksjonene, og som gjør at jeg slipper å skrive inn rest.status og console.error etter catchen))
