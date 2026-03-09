# CineShare Frontend Snapshot

This folder contains the sanitized Angular frontend for CineShare. It is configured for local development and portfolio/demo review against the local Spring Boot API in `../CineShare-backend`.

## What To Know

- Local API target: the app points to `http://localhost:5000/api`.
- Production API references were removed from this snapshot.
- Auth still works locally, but the shared repository no longer ships with any existing user data or database file.
- The frontend can run in Angular dev mode or through the included SSR Docker image.

## Main Areas

- Home, login, and registration flows.
- Global movie ranking view.
- Personal movie list for authenticated users.
- Cookie-based session persistence on the client.

## Run Locally

```bash
npm install
npm start
```

Default dev URL: `http://localhost:4200`

## Build

```bash
npm run build
npm run start:ssr
```

SSR URL: `http://localhost:4000`

## Notes

- API configuration lives in `src/app/config/app-config.ts`.
- Docker support is defined at the repository root in `../docker-compose.yml`.
- This snapshot is intended to showcase structure, UI, and integration patterns rather than act as a production deployment bundle.
