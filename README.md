![Pipeline Status](https://gitlab.dpt-info.univ-littoral.fr/rial.mohamed/elite_le_compagnon_equipement/badges/main/pipeline.svg)

![Coverage](https://sonarcloud.io/api/project_badges/measure?project=ulco_elite-le-compagnon-equipement&metric=coverage)
![Bugs](https://sonarcloud.io/api/project_badges/measure?project=ulco_elite-le-compagnon-equipement&metric=bugs)
![Code Smells](https://sonarcloud.io/api/project_badges/measure?project=ulco_elite-le-compagnon-equipement&metric=code_smells)

# Group:

* Mohamed RIAL
* Baptiste COLLESSON
* Rafi Oussama
* Farah Touma
* Douimia abdelmoughit
* Meryem Ziyani 

# ELITE: Le compagnon equipement

A professional equipment management platform featuring a robust PHP backend and a high-performance reactive frontend. This project leverages the Symfony ecosystem to provide a seamless, secure, and containerized experience for managing equipment assets.

## 🚀 Features

* ✨ **Reactive UI with Stimulus**: Utilizes Hotwired Stimulus and Turbo to deliver a fast, single-page application feel without the complexity of heavy JavaScript frameworks.
* 🛡️ **Advanced CSRF Protection**: Implements a custom "double-submit" CSRF token strategy specifically optimized for Symfony and Turbo form submissions.
* 🐳 **Docker-Ready**: Fully containerized architecture (Backend, Frontend, and Infrastructure) for consistent development and production environments.
* 🛠️ **Developer Tooling**: Includes built-in CLI utilities and a structured Stimulus controller architecture for scalable frontend logic.

## 📦 Installation

### Prerequisites
• Docker and Docker Compose

### Setup
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd elite-le-compagnon-equipement
   ```

2. Start the infrastructure using Docker:
   ```bash
   docker-compose up -d
   ```

3. Install backend dependencies:
   ```bash
   docker-compose exec php composer install
   ```

## ⚙️ Configuration

Environment variables should be managed in the `backend/.env` file. Key configurations include:

```env

# Database Configuration
DATABASE_URL="mysql://mariadb:mariadb@mariadb:3306/mariadb"

# Symfony Framework
APP_ENV=dev
APP_SECRET=your_secret_hash
```

## ⚡ Deployment

The project provide a simple docker image, you need to connect it with your own database.
Use the following command to deploy the project:

```bash
docker run -d \
  -p 80:80 \
  -e DATABASE_URL="<database_url>" \
  gitlab.dpt-info.univ-littoral.fr:5050/rial.mohamed/elite_le_compagnon_equipement:latest
```

Or with compose:

```yml
services:
  app:
    image: gitlab.dpt-info.univ-littoral.fr:5050/rial.mohamed/elite_le_compagnon_equipement:latest
    ports:
      - "80:80"
    environment:
      DATABASE_URL: "<database_url>"
```

## 🧪 End-to-End Tests 

### Prerequisites
   ```bash
   Node.js ≥ 18
   npm
   ```

• The backend and frontend must be running locally

### Setup
From the root of the project, run the following commands:
```bash
npm install
npx playwright install
```

### Launch tests :
From the E2E directory:
```bash
npx playwright test
```


