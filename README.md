# FIFA World Cup 2026 Referee System API

Une API REST pour gérer le corps arbitral de la Coupe du Monde de la FIFA 2026, construite avec Node.js, Express.js, Sequelize et PostgreSQL. L'architecture est structurée en MVC.

## Fonctionnalités

- **Arbitres (Referees)** : CRUD complet. Possède un index sur la nationalité.
- **Matchs (Matches)** : CRUD complet. Possède un index sur la date.
- **Affectations (Assignments)** : CRUD complet avec relations (Clés étrangères) vers Arbitres et Matchs.

## Prérequis

- Node.js (v14+)
- PostgreSQL installé et en cours d'exécution.

## Installation et Lancement

1.  **Cloner / Ouvrir le projet**
    Assurez-vous d'être dans le dossier racine du projet.

2.  **Installer les dépendances**
    ```bash
    npm install
    ```

3.  **Configurer la Base de Données**
    - Créez une base de données PostgreSQL nommée `fifa2026_arbitrage` (ou ajustez le nom dans le `.env`).
    - Modifiez le fichier `.env` à la racine pour correspondre à vos identifiants PostgreSQL (utilisateur, mot de passe, port).

4.  **Lancer le Serveur**
    ```bash
    node index.js
    ```
    Le serveur démarrera sur `http://localhost:3000` et Sequelize synchronisera automatiquement les modèles avec la base de données (création des tables).

## Structure du Projet (MVC)

- `config/` : Configuration de la base de données.
- `models/` : Modèles Sequelize (Referee, Match, Assignment) et relations.
- `controllers/` : Logique métier et requêtes vers la BDD.
- `routes/` : Définition des endpoints de l'API.
- `middlewares/` : Logs (Morgan), gestion d'erreurs globale, validation des requêtes (Joi).

## Tests Postman

Un fichier Postman est inclus dans le dossier `postman/`. 
Importez le fichier `FIFA_World_Cup_2026_Referees.postman_collection.json` dans votre application Postman pour tester toutes les routes.
# Arbitrage
