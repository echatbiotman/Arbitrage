# API Arbitrage - FIFA World Cup 2026

Une API REST pour gérer le corps arbitral de la Coupe du Monde de la FIFA 2026. L'architecture respecte strictement le pattern MVC demandé.

## Arborescence du Projet

```
referee-api/
├── config/
│   └── database.js           # Connexion Sequelize à PostgreSQL
├── models/
│   ├── index.js              # Initialisation + associations
│   ├── arbitre.model.js      # Modèle Arbitre (PK)
│   ├── match.model.js        # Modèle Match (PK)
│   └── affectation.model.js  # Modèle Affectation (FK arbitreId, matchId)
├── controllers/
│   ├── arbitre.controller.js
│   ├── match.controller.js
│   └── affectation.controller.js
├── routes/
│   ├── arbitre.routes.js
│   ├── match.routes.js
│   └── affectation.routes.js
├── middlewares/
│   ├── logger.middleware.js   # Journalisation des requêtes
│   ├── validate.middleware.js # Validation des données entrantes
│   └── error.middleware.js    # Gestion centralisée des erreurs
├── server.js                  # Point d'entrée de l'application
├── package.json
└── README.md
```

## Installation

1. Assurez-vous d'avoir Node.js installé.
2. Assurez-vous d'avoir PostgreSQL installé et lancé.
3. Créez une base de données PostgreSQL nommée `fifa2026_arbitrage`.
4. À la racine du projet (`referee-api`), exécutez `npm install`.
5. Vérifiez ou créez le fichier `.env` avec vos identifiants PostgreSQL.

## Lancement

```bash
npm start
# ou
npm run dev
```

L'API sera disponible sur `http://localhost:3000`. Les tables seront automatiquement synchronisées dans la base de données.
