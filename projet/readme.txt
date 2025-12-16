================================================================================
             TECHSUPPORT MANAGER - GUIDE D'INSTALLATION
================================================================================

Ce fichier contient les instructions pour installer et executer le projet.
Suivez les etapes dans l'ordre.

================================================================================
PREREQUIS A INSTALLER
================================================================================

1. JAVA JDK 17 OU SUPERIEUR
   --------------------------
   Telecharger: https://adoptium.net/temurin/releases/
   
   Verification:
   > java -version
   (doit afficher version 17 ou plus)

2. MAVEN 3.9+
   -----------
   Telecharger: https://maven.apache.org/download.cgi
   Ajouter au PATH: bin/ de Maven
   
   Verification:
   > mvn -version

3. NODE.JS 18+ ET NPM
   -------------------
   Telecharger: https://nodejs.org/
   (Prendre la version LTS)
   
   Verification:
   > node -v
   > npm -v

4. POSTGRESQL 15+
   ---------------
   Telecharger: https://www.postgresql.org/download/
   
   Pendant l'installation:
   - Retenir le mot de passe du superuser (postgres)
   - Port par defaut: 5432
   
   Verification (dans terminal):
   > psql -U postgres -c "SELECT version();"

================================================================================
ETAPE 1: CONFIGURER LA BASE DE DONNEES
================================================================================

Ouvrir un terminal PostgreSQL (psql) ou pgAdmin et executer:

   CREATE DATABASE techsupport_db;

OU via ligne de commande:
   > psql -U postgres -c "CREATE DATABASE techsupport_db;"

--------------------------------------------------------------------------------
IMPORTANT: Modifier le fichier application.properties si necessaire
--------------------------------------------------------------------------------
Fichier: projet/backend/src/main/resources/application.properties

Modifier ces lignes avec VOS identifiants PostgreSQL:

   spring.datasource.url=jdbc:postgresql://localhost:5432/techsupport_db
   spring.datasource.username=postgres
   spring.datasource.password=VOTRE_MOT_DE_PASSE_POSTGRESQL

================================================================================
ETAPE 2: LANCER LE BACKEND (Spring Boot)
================================================================================

1. Ouvrir un terminal dans le dossier backend:
   > cd projet/backend

2. Compiler et lancer:
   > mvn spring-boot:run

   OU compiler puis lancer:
   > mvn clean package
   > java -jar target/techsupport-api-1.0.0.jar

3. Attendre le message:
   "Started TechSupportApplication in X seconds"

4. L'API est disponible sur: http://localhost:8080

--------------------------------------------------------------------------------
UTILISATEURS PAR DEFAUT (crees automatiquement au demarrage)
--------------------------------------------------------------------------------
   | Username    | Mot de passe | Role       |
   |-------------|--------------|------------|
   | admin       | admin123     | ADMIN      |
   | technicien  | tech123      | TECHNICIEN |
   | client      | client123    | CLIENT     |

================================================================================
ETAPE 3: LANCER LE FRONTEND (React)
================================================================================

1. Ouvrir un NOUVEAU terminal dans le dossier frontend:
   > cd projet/frontend

2. Installer les dependances:
   > npm install

3. Lancer l'application React:
   > npm run dev

4. L'application est disponible sur: http://localhost:3000

================================================================================
UTILISATION DE L'APPLICATION
================================================================================

1. Ouvrir http://localhost:3000 dans votre navigateur

2. Se connecter avec un des comptes par defaut:
   - admin / admin123 (acces complet)
   - technicien / tech123 (gestion tickets)
   - client / client123 (creation tickets)

3. Fonctionnalites:
   CLIENT:
   - Creer des tickets
   - Voir ses tickets
   - Ajouter des commentaires
   - Cloturer un ticket resolu

   TECHNICIEN:
   - Voir tous les tickets
   - Prendre en charge un ticket
   - Changer le statut
   - Repondre aux tickets

   ADMIN:
   - Tout ce que fait le technicien
   - Gerer les utilisateurs (CRUD)
   - Gerer les categories
   - Assigner des tickets

================================================================================
STRUCTURE DU PROJET
================================================================================

projet/
├── backend/                          <- API Spring Boot
│   ├── pom.xml                       <- Dependances Maven
│   └── src/main/java/com/techsupport/
│       ├── TechSupportApplication.java
│       ├── entities/                 <- Entites JPA
│       ├── enums/                    <- Enumerations
│       ├── repositories/             <- Couche DAO
│       ├── services/                 <- Couche Metier
│       ├── controllers/              <- Couche Web (REST)
│       ├── security/                 <- JWT & Spring Security
│       ├── config/                   <- Configuration
│       └── dto/                      <- Data Transfer Objects
│
└── frontend/                         <- Application React
    ├── package.json
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── context/                  <- AuthContext
        ├── services/                 <- Appels API
        ├── components/               <- Composants reutilisables
        ├── pages/                    <- Pages de l'application
        └── assets/css/               <- Styles CSS

================================================================================
ENDPOINTS API (pour Postman)
================================================================================

BASE URL: http://localhost:8080

AUTHENTIFICATION:
POST /api/auth/login        <- Connexion
POST /api/auth/register     <- Inscription
GET  /api/auth/me           <- Utilisateur courant

TICKETS:
GET    /api/tickets              <- Liste (TECH/ADMIN)
GET    /api/tickets/mes-tickets  <- Mes tickets
GET    /api/tickets/{id}         <- Detail
POST   /api/tickets              <- Creer
PUT    /api/tickets/{id}         <- Modifier
DELETE /api/tickets/{id}         <- Supprimer (ADMIN)
PUT    /api/tickets/{id}/prendre <- Prendre en charge
PUT    /api/tickets/{id}/statut/{statut} <- Changer statut

UTILISATEURS (ADMIN):
GET    /api/users
GET    /api/users/{id}
POST   /api/users?role=CLIENT
PUT    /api/users/{id}
DELETE /api/users/{id}

CATEGORIES:
GET    /api/categories
POST   /api/categories           <- (ADMIN)
PUT    /api/categories/{id}      <- (ADMIN)
DELETE /api/categories/{id}      <- (ADMIN)

COMMENTAIRES:
GET  /api/tickets/{id}/commentaires
POST /api/tickets/{id}/commentaires

================================================================================
PROBLEMES FREQUENTS
================================================================================

1. "Port 8080 deja utilise"
   -> Changer le port dans application.properties:
      server.port=8081
   -> Ou arreter le processus qui utilise le port

2. "Connection refused" PostgreSQL
   -> Verifier que PostgreSQL est demarre
   -> Verifier username/password dans application.properties

3. "npm: command not found"
   -> Reinstaller Node.js
   -> Redemarrer le terminal

4. Erreur CORS
   -> Le backend doit etre demarre AVANT le frontend
   -> Verifier que le proxy est configure dans vite.config.js

5. "mvn: command not found"
   -> Ajouter Maven au PATH systeme
   -> Ou utiliser le wrapper: ./mvnw spring-boot:run

================================================================================
POUR LE RAPPORT DE PROJET
================================================================================

N'oubliez pas d'inclure:
- [ ] Architecture technique (schema en couches)
- [ ] Diagramme de classes UML
- [ ] Captures d'ecran de l'application
- [ ] Ce fichier README
- [ ] Le code source (backend + frontend)
- [ ] Script SQL (export de la base)
- [ ] Presentation PowerPoint

Pour exporter la base de donnees:
> pg_dump -U postgres techsupport_db > techsupport_dump.sql

================================================================================
CONTACT / AIDE
================================================================================

En cas de probleme, verifiez:
1. Que Java 17+ est installe
2. Que PostgreSQL est demarre
3. Que la base techsupport_db existe
4. Que les identifiants dans application.properties sont corrects
5. Que le backend est lance AVANT le frontend

================================================================================
