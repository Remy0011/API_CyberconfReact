# API Cyberconf React

Application React créée avec Vite pour consulter les conférences Cyberconf.

## Lancement

```powershell
npm install
npm run build
npm run dev
```

L'interface est disponible sur le serveur Vite affiché dans le terminal.

## Lancement de l'API avec Docker

À la racine du projet :

```powershell
docker compose up -d
```

L'API écoute ensuite sur `http://localhost:4555` et Mongo Express sur `http://localhost:9555`.
Pour arrêter les services :

```powershell
docker compose down
```

## Fonctionnalités

- Consultation de la liste et des fiches de conférences.
- Formatage des dates en français.
- Connexion et inscription.
- Gestion de session et accès administrateur protégé.
- Création, modification et suppression des conférences.
- Gestion des types d'utilisateurs.
- Affichage des erreurs de chargement, réseau, validation et authentification.

## Structure du projet

- `src/pages` : pages principales et écrans d'administration.
- `src/components` : formulaires, listes, fiches et composants partagés.
- `src/context` : contexte d'authentification.
- `src/services` : appels à l'API.
- `src/utils` : fonctions de formatage.

## Note sur l'utilisation de l'IA

Une assistance IA a été utilisée pour aider à la rédaction et à l'amélioration du code.
Toutes les modifications ont été vérifiées et adaptées au projet avant intégration.
