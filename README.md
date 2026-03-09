# CineShare Snapshot

This repository is a sanitized snapshot of the CineShare full-stack build, prepared for CV, portfolio, and GitHub sharing without exposing private runtime data or local development artifacts.

## Project Structure

- `CineShare-frontend`: Angular 18 frontend for authentication, movie rankings, and personal watchlist flows.
- `CineShare-backend`: Spring Boot 3 API backed by SQLite for users, movies, likes, and JWT-based auth.

## What To Know

- Secrets removed: checked-in database content, compiled backend artifacts, and hardcoded production API/domain references have been stripped out or replaced with local-only defaults.
- Local-first snapshot: the project is configured to run on `localhost` only. There are no live demo or production URLs included in this snapshot.
- Empty database by design: the backend now starts against a clean SQLite file path so reviewers can inspect the codebase without inheriting old user or content data.
- Docker included: `docker-compose.yml` runs both applications together for a quick local demo.

## Feature Overview

- User registration and login with JWT authentication.
- Global movie ranking sorted by likes.
- Personal movie list management for authenticated users.
- Angular SSR frontend with responsive UI and cookie-based session persistence.
- Spring Boot API with OpenAPI/Swagger UI and health endpoint exposure.

## Demo Snapshot Adjustments

- The old deployed API URL references were replaced with local API configuration.
- The checked-in SQLite database file was removed so no user, movie, or auth data ships with the repo.
- Backend request logging was cleaned up to avoid printing auth payloads or credentials.
- Runtime settings such as JWT secret, CORS origins, and database path are now documented and configurable through environment variables.

## Run Locally

### Option 1: Docker Compose

1. Copy `.env.example` to `.env` if you want to override defaults.
2. Run `docker compose up --build`.
3. Open:
   - Frontend: `http://localhost:4000`
   - Backend API: `http://localhost:5000`
   - Swagger UI: `http://localhost:5000/swagger-ui/index.html`

### Option 2: Run Each App Manually

Frontend:

```bash
cd CineShare-frontend
npm install
npm start
```

Backend:

```bash
cd CineShare-backend
mkdir -p data
mvn spring-boot:run
```

The frontend expects the API at `http://localhost:5000/api`.

## Environment Notes

- `JWT_SECRET`: Base64-encoded JWT signing secret for local use.
- `APP_CORS_ALLOWED_ORIGINS`: Comma-separated frontend origins allowed by the backend.
- `APP_DATABASE_PATH`: SQLite database file path. Docker uses `/data/CineShare.db`.
- `SERVER_PORT`: Spring Boot server port.

## Housekeeping

- Build outputs and local databases are ignored in the root `.gitignore`.
- The backend `data/` directory is kept in the repo only as an empty mount point for local SQLite files.
- If you plan to publish this as a single new repository, review the nested `.git` folders inside each app before pushing.
