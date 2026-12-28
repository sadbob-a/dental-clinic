# Dental Clinic Management System

Spring Boot 4.1 (Java 25) + PostgreSQL 16 API in `backend/`; React 19 + Vite + Tailwind 4 admin panel in `frontend/`.

## Commands
- Database: `docker compose up -d postgres` (full compose does not work yet: no Dockerfiles)
- Backend: `cd backend && ./mvnw spring-boot:run -Dspring-boot.run.profiles=dev` (port 8002)
- Backend tests: `cd backend && ./mvnw test`
- Frontend: `cd frontend && npm install && npm run dev` (port 5050)
- Checks: `npm run build && npm run lint`

## Layout
- Backend is organised by feature under `com.sadbob.dentalclinic`: controller, service, repository, entity, dto, mapper (MapStruct).
- Frontend: `src/features/<name>/`, shared layout in `src/components/layout/`, API client in `src/api/client.ts`.
- Roles: ADMIN, RECEPTIONIST, DENTIST.

## Rules
- Never edit an applied Flyway migration; add `V9__...` or later.
- No secrets or real patient data in the repo (it is public).
- Add a test with every bug fix.
- Work on one item at a time, on a branch, and show the diff before committing.

## Current state
- Most frontend pages are placeholders. The earlier MUI panel is in git history at `599a8e6` (reference only).
- README describes some things that do not exist yet (audit log, mobile app, CI, Nginx).
- Known issues and priorities: see `PROJECT_STATUS.md` if present locally.
