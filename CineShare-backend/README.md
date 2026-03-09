# CineShare Backend Snapshot

This folder contains the sanitized Spring Boot backend for CineShare. It exposes the auth, movie, likes, health, and Swagger endpoints used by the local frontend snapshot.

## What To Know

- The backend uses SQLite and now starts against a clean local database path.
- No existing user or movie data is included in this shared snapshot.
- JWT secret, CORS origins, server port, and database path are configurable via environment variables.
- Swagger UI is available locally for endpoint inspection.

## Main Endpoints

- `/api/users/register`
- `/api/users/login`
- `/api/movies`
- `/api/movies/my-list`
- `/swagger-ui/index.html`
- `/actuator/health`

## Run Locally

```bash
mkdir -p data
mvn spring-boot:run
```

Default API URL: `http://localhost:5000`

## Environment Variables

- `JWT_SECRET`: Base64-encoded secret used to sign JWTs.
- `APP_CORS_ALLOWED_ORIGINS`: Comma-separated allowed frontend origins.
- `APP_DATABASE_PATH`: SQLite file path.
- `SERVER_PORT`: API port.

## Notes

- Docker support is defined in `Dockerfile` and the root `../docker-compose.yml`.
- The backend uses Hibernate auto-update to create tables in a fresh SQLite database on first run.
- Runtime build output in `target/` and generated database files are intentionally excluded from the shareable snapshot.
