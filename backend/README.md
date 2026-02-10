# ELITE_Le_Compagnon_Equipement_BACKEND

# 1 Créer la base de données (selon DATABASE_URL dans .env)
php bin/console doctrine:database:create

# 2 Générer la migration pour créer les tables à partir des entités
php bin/console make:migration

# 3 Appliquer la migration dans la base de données
php bin/console doctrine:migrations:migrate

# 4 Lancer le serveur de développement Symfony
symfony serve
# (ou en alternative : php -S 127.0.0.1:8000 -t public)

# 5 (Optionnel) Charger des données de test avec les fixtures
php bin/console doctrine:fixtures:load
