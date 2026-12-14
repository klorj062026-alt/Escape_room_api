Fremgangsmåte:

1.Sette opp databasene:
Installerte node/express, sequelize, tedious, zod og dotenv gjennom terminalen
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

3.ZOD
