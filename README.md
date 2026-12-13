# Blox-Fruit Info

Prototype bilingue (français / anglais) d'un site communautaire indépendant sur Blox Fruits.

## Fichiers
- `index.html` : structure des pages et sections.
- `style.css` : design responsive.
- `data.js` : données des fruits et catégories de l'encyclopédie.
- `app.js` : recherche, filtres, langue et calculateur de trade.

## Tester
Ouvre `index.html` dans un navigateur. Une connexion internet est nécessaire pour charger la police Google Fonts ; le site fonctionne aussi sans elle avec une police de secours.

## Ajouter ou corriger des valeurs
Dans `data.js`, chaque fruit possède :
- `regularValue` : valeur normale
- `permValue` : valeur permanente
- `demand` : demande sur 10
- `source` : URL ou nom de la source consultée
- `updated` : date de vérification (AAAA-MM-JJ)

Ne renseigne pas une valeur sans vérifier la source et la date. Les valeurs sont des estimations communautaires et peuvent diverger selon les trackers. Le calculateur utilise les valeurs normales (`regularValue`) de ce fichier.

## Publier gratuitement avec GitHub Pages
1. Crée un compte GitHub si tu n'en as pas.
2. Crée un dépôt public nommé `blox-fruit-info`.
3. Ajoute les quatre fichiers du projet à la racine du dépôt (`index.html`, `style.css`, `data.js`, `app.js`).
4. Dans le dépôt, ouvre **Settings → Pages**.
5. Dans **Build and deployment**, choisis **Deploy from a branch**.
6. Sélectionne la branche `main` et le dossier `/ (root)`, puis enregistre.
7. Attends la publication ; l'adresse sera du type `https://TON-PSEUDO.github.io/blox-fruit-info/`.

GitHub Pages publie des fichiers statiques. Le dépôt doit être public avec GitHub Free. Le site sera visible publiquement : ne mets aucune donnée personnelle ou secrète dans le dépôt.

## À compléter ensuite
- Ajouter la liste complète des fruits et fiches détaillées originales.
- Ajouter les autres objets échangeables (gamepasses / items si souhaité).
- Mettre en place un historique des valeurs et un processus de vérification.
- Ajouter des pages dédiées à chaque fruit, aux îles, boss, races, armes et quêtes.
- Si une base de données distante est ajoutée plus tard, ne jamais placer de clé secrète dans le code public du navigateur.

## Sources et propriété intellectuelle
Ce projet est un site de fans indépendant, non affilié à Roblox ni aux créateurs de Blox Fruits. Les noms et marques restent la propriété de leurs ayants droit. Le Wiki et les trackers de valeurs sont des sources de consultation : ne recopiez pas leurs articles, leurs images ou leurs bases de données sans respecter leurs licences, conditions et attributions. Rédigez des descriptions originales et utilisez des images autorisées.

## Éditeur local
Ouvre `admin.html` pour ajouter/modifier fruits, valeurs, demandes, sources et dates. Télécharge `data.js`, puis remplace le fichier du même nom dans GitHub pour publier les changements. L'éditeur n'est pas protégé par une authentification serveur.
