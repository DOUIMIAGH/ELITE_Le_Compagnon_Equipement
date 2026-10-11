# ELITE — Le compagnon équipement

**Recherche et comparaison d’équipements sportifs**

Présenté par [Abdelmoughit Douimia](https://github.com/DOUIMIAGH).

J’ai participé à la réalisation d’**ELITE**, une application web qui aide à rechercher des équipements sportifs selon le sport pratiqué et le budget, puis à comparer leurs caractéristiques.

Ce projet a été réalisé en **Master 1 Web & Science des Données à l’Université du Littoral Côte d’Opale (ULCO), en 2025–2026**, au sein d’une équipe de six étudiants. Ce dépôt en présente le code et l’architecture dans mon portfolio.

## Fonctionnalités

- **Recherche par sport** : sélection d’une catégorie et récupération des produits via une API.
- **Filtrage par budget** : réglage d’une fourchette de prix, puis filtrage côté interface.
- **Fiches produits** : image, prix, stock et consultation des avis.
- **Comparaison** : sélection d’au moins deux équipements et affichage côte à côte de leur description, catégorie, prix, stock et note.
- **Interface adaptative** : composants React et mise en page avec Tailwind CSS.
- **Données de démonstration** : catalogue et avis générés avec les fixtures Doctrine.

Le formulaire comprend aussi le niveau et la fréquence de pratique. Dans cette version, la sélection des produits utilise le sport et la fourchette de prix.

## Technologies

| Partie | Technologies présentes dans le projet |
| --- | --- |
| Interface | Next.js 16.1.6, React 19.2.3, TypeScript, Tailwind CSS 4 |
| API | PHP ≥ 8.2, Symfony 7.4, API Platform 4.2 |
| Données | Doctrine ORM, MariaDB 10.3 dans Docker Compose |
| Environnement local | Docker Compose, Nginx, Adminer |
| Tests | PHPUnit 11.5 et Playwright |
| Configuration CI d’origine | GitLab CI, SonarCloud, construction d’image Docker |

La configuration GitLab d’origine est conservée dans `.gitlab-ci.yml`.

## Organisation du dépôt

| Chemin | Rôle |
| --- | --- |
| `front/` | Application Next.js et composants du formulaire, des produits et de la comparaison |
| `backend/src/Entity/` | Modèles `Product` et `Review` exposés par API Platform |
| `backend/src/DataFixtures/` | Catalogue et avis de démonstration |
| `backend/migrations/` | Migrations historiques du projet universitaire |
| `backend/tests/` | Test de l’API produits |
| `E2E/` | Scénarios Playwright : accueil, recherche et comparaison |
| `docker/` | Configuration PHP, Nginx et Adminer |
| `docker-compose.yml` | Services de développement |

L’interface appelle l’API Symfony ; Doctrine assure la persistance des produits et des avis dans MariaDB. Nginx transmet les requêtes vers l’interface et le backend.

## Démarrage local avec Docker

### Prérequis

- Docker et Docker Compose.
- Pour exécuter le frontend ou Playwright hors Docker : Node.js **≥ 20.9** et npm. Le conteneur du projet utilise Node.js 24.

Cloner le projet :

```bash
git clone https://github.com/DOUIMIAGH/ELITE_Le_Compagnon_Equipement.git
```

```bash
cd ELITE_Le_Compagnon_Equipement
```

Puis, depuis la racine du projet :

**1. Démarrer la base et le backend.**

```bash
docker compose up -d --build mariadb php
```

**2. Installer les dépendances PHP.**

```bash
docker compose exec -w /var/www/html php composer install
```

**3. Générer une configuration locale avec un secret propre à cette installation.**

Sur une nouvelle installation, cette commande crée `backend/.env.local`. Si ce fichier existe déjà, conserve son contenu et définis-y `APP_SECRET` sans le remplacer.

```bash
docker compose exec -w /var/www/html php php -r 'file_put_contents(".env.local", "APP_SECRET=".bin2hex(random_bytes(32)).PHP_EOL);'
```

La connexion à la base MariaDB du conteneur est déjà définie dans `backend/.env`. Les réglages personnels peuvent être placés dans `backend/.env.local`, qui est ignoré par Git.

**4. Initialiser une base de démonstration vide.**

Les migrations historiques contiennent des opérations redondantes. Pour une nouvelle base locale, créer directement le schéma à partir des entités :

```bash
docker compose exec -w /var/www/html php php bin/console doctrine:schema:create
```

Charger ensuite le catalogue sans purger la base :

```bash
docker compose exec -w /var/www/html php php bin/console doctrine:fixtures:load --append --no-interaction
```

Ces deux commandes concernent une base locale vide et sont à exécuter une seule fois. Répéter le chargement avec `--append` ajouterait des doublons.

**5. Démarrer l’interface et le proxy.**

```bash
docker compose up -d node nginx adminer
```

| Service | Adresse locale |
| --- | --- |
| Application | <http://127.0.0.1> |
| Frontend direct | <http://127.0.0.1:3000> |
| API produits | <http://127.0.0.1/api/products> |
| API Symfony directe | <http://127.0.0.1:8000/api> |
| Adminer | <http://127.0.0.1:8181> |

## Tests présents dans le dépôt

Le dossier `E2E/` contient trois scénarios Playwright portant sur l’accueil, la recherche par sport et la comparaison de produits. L’application doit être démarrée avant leur exécution.

```bash
cd E2E
```

```bash
npm ci
```

```bash
npx playwright install chromium
```

```bash
BASE_URL=http://127.0.0.1 npx playwright test --browser=chromium
```

Depuis la racine du dépôt, le test PHPUnit peut être lancé avec :

```bash
docker compose exec -w /var/www/html php php bin/phpunit
```

Les tests de l’API nécessitent une base de test et des données cohérentes avec les assertions.

## Évolutions prévues

ELITE est un prototype universitaire. Les prochaines évolutions concernent :

- Harmoniser les données produits et avis entre l’API et l’interface.
- Externaliser les adresses de l’API actuellement écrites avec `localhost` et `127.0.0.1`.
- Regrouper les migrations historiques redondantes en une procédure reproductible.
- Compléter les images absentes de certaines fixtures et réaligner les tests avec le catalogue.
- Exploiter le niveau et la fréquence de pratique dans la sélection des équipements.

## Contexte et crédits

**Projet présenté dans le portfolio d’Abdelmoughit Douimia.**

Le développement initial a été réalisé collectivement en M1 à l’ULCO, avec :

- Mohamed RIAL
- Baptiste COLLESSON
- Rafi Oussama
- Farah Touma
- Abdelmoughit Douimia
- Meryem Ziyani

Les fonctionnalités décrites représentent le résultat du travail de l’équipe.
