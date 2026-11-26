# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


<!-- Roadmap -->
React est une bibliothèque JavaScript open-source développée par Facebook, utilisée pour créer des interfaces utilisateur dynamiques et réactives.

Vite, quant à lui, est un outil de build moderne et ultra-rapide conçu pour le développement web. 

Pourquoi utiliser Vite avec React ?

Démarrage rapide : peu importe la taille du projet.

HMR instantané : modifications visibles immédiatement sans rechargement complet.

Build optimisé : code final plus petit et performant.

Extensible : support des plugins et configuration flexible.



npm install react-data-table-component styled-components axios
npm install react-icons react-router-dom
npm install react-bootstrap bootstrap   


<!-- Server -->
npm init -y
npm install bcrypt cors express jsonwebtoken mongoose multer nodemon path 
<!-- lancement du userSeed -->
node --env-file=.env userSeed.js

<!-- Installation de Dotenv : un module sans dépendance qui charge les variables d'environnement à partir d'un .env fichier process.env. -->
=> npm install dotenv --save
Voici le rôle de chaque commande et package :

---

**FRONTEND (Vite + React)**

`npm create vite@latest` — Crée un nouveau projet React avec Vite comme bundler (plus rapide que Create React App).

`react-data-table-component` — Composant prêt à l'emploi pour afficher des tableaux de données avec tri, pagination, recherche.

`styled-components` — Permet d'écrire du CSS directement dans les fichiers JS sous forme de composants.

`axios` — Client HTTP pour faire des appels API (GET, POST, PUT, DELETE) vers ton serveur.

`react-icons` — Bibliothèque d'icônes (FontAwesome, Material, etc.) utilisables comme composants React.

`react-router-dom` — Gère la navigation entre les pages (routes) dans l'application React.

`react-bootstrap` — Composants Bootstrap (Button, Card, Modal…) adaptés pour React.
`bootstrap` — La librairie Bootstrap de base (CSS, grille, utilitaires), requise par react-bootstrap.

---

**BACKEND (Node + Express)**

`npm init -y` — Initialise un projet Node.js en créant un `package.json` avec les valeurs par défaut (le `-y` évite les questions interactives).

`bcrypt` — Hashage des mots de passe avant de les stocker en base (sécurité).
`cors` — Autorise les requêtes cross-origin entre ton frontend (ex: port 5173) et ton backend (ex: port 5000).
`express` — Framework web pour créer les routes et gérer les requêtes HTTP côté serveur.
`jsonwebtoken` — Génère et vérifie des tokens JWT pour l'authentification des utilisateurs.
`mongoose` — ODM pour interagir avec MongoDB via des schémas et modèles JavaScript.
`multer` — Middleware pour gérer l'upload de fichiers (images, documents) dans les requêtes.
`nodemon` — Redémarre automatiquement le serveur à chaque modification d'un fichier (utile en développement).
`path` — Module natif Node.js pour manipuler les chemins de fichiers de façon cross-platform.

---

**SEED**

`node --env-file=.env userSeed.js` — Exécute le script `userSeed.js` en chargeant les variables d'environnement depuis le fichier `.env` (connexion MongoDB, clés secrètes…), pour pré-remplir la base de données avec des utilisateurs initiaux.


 la fonction createContext sert à créer un Contexte qui permet de partager des données entre plusieurs composants sans avoir à passer les props manuellement à chaque niveau de l’arborescence.



**C'est une application de gestion de stock et de ventes** destinée à deux types d'utilisateurs.

**L'administrateur** peut gérer l'ensemble du système : il crée et gère les catégories de produits, les fournisseurs, les produits avec leur prix et leur stock, et les utilisateurs de l'application. Il dispose d'un tableau de bord qui lui donne une vue globale — nombre de produits, stock total, commandes du jour, chiffre d'affaires du jour — ainsi que les produits en rupture de stock, les produits à stock faible et les produits les plus vendus.

**Le personnel** peut consulter la liste des produits disponibles, filtrer par catégorie, et passer des commandes. Quand il commande un produit, il choisit une quantité, le total est calculé automatiquement, et le stock est mis à jour en base de données. Si la quantité demandée dépasse le stock disponible, l'application l'en informe immédiatement.

**Les deux rôles** peuvent consulter  et modifier leur profil personnel (nom, email, adresse, mot de passe).


En résumé : un admin gère le catalogue et surveille le stock, le personnel passe des commandes et consomme ce stock — l'application garde la trace de tout en temps réel.


Vous avez raison, j'ai simplifié. Une application To-Do peut aller bien plus loin :

**Version basique**
- Ajouter, modifier, supprimer, cocher une tâche

**Version intermédiaire**
- Organiser les tâches par **catégories** ou **projets**
- Définir une **date limite** (deadline)
- Définir une **priorité** (haute, moyenne, basse)
- **Filtrer** par statut (tout, en cours, terminé)
- **Rechercher** une tâche

**Version avancée**
- **Rappels et notifications** à une heure précise
- **Sous-tâches** (une tâche peut contenir plusieurs étapes)
- **Collaboration** — assigner une tâche à quelqu'un d'autre
- **Commentaires** sur une tâche
- **Pièces jointes** (fichiers, images)
- **Glisser-déposer** pour réorganiser les tâches
- **Statistiques** — tâches complétées par jour, productivité



**M — MongoDB**
C'est la **base de données**. Elle stocke les données sous forme de documents JSON. Dans votre IMS par exemple, elle stocke les produits, les utilisateurs, les commandes.


**E — Express.js**
C'est le **framework backend**. Il tourne sur Node.js et gère les routes, les requêtes et les réponses HTTP. C'est lui qui reçoit les appels de votre frontend et communique avec MongoDB. Dans votre IMS c'est lui qui gère `/api/produit`, `/api/order` etc.


**R — React**
C'est la **bibliothèque frontend**. Elle construit l'interface que l'utilisateur voit et avec laquelle il interagit. Dans votre IMS c'est tout ce que vous voyez — le tableau de bord, les formulaires, les tableaux de données.

---

**N — Node.js**
C'est l'**environnement d'exécution** qui permet à JavaScript de tourner côté serveur. Sans Node.js, Express ne peut pas fonctionner. C'est le moteur qui fait tourner tout votre backend.

---

**En résumé :**
| Couche | Technologie | Rôle |
|---|---|---|
| Base de données | MongoDB | Stocker les données |
| Backend | Express.js | Gérer la logique et les API |
| Frontend | React | Afficher l'interface |
| Environnement | Node.js | Faire tourner le serveur |

