# 1-on-1 Mentor Platform (Java Stack)

This repository now contains a full-stack starter for your roadmap.

## Structure
- `backend/` Spring Boot API + WebSocket signaling
- `frontend/` Next.js app (auth, dashboard, live session room)
- `docker-compose.yml` full local stack (frontend + backend + postgres)

## What is implemented now
- JWT auth (`/api/auth/signup`, `/api/auth/login`)
- Roles (`MENTOR`, `STUDENT`)
- Session management APIs
- STOMP WebSocket setup (`/ws`, `/app`, `/topic`)
- Real-time channels for:
  - code collaboration
  - chat
  - WebRTC signaling relay
- Next.js pages:
  - login
  - signup
  - dashboard
  - session room with Monaco + chat + video panels

## Run with Docker (recommended)
```bash
docker compose up --build
```

Then open:
- Frontend: `http://localhost:3000`
- Backend health: `http://localhost:8080/api/health`

## Run locally without Docker
Backend:
```bash
cd backend
mvn spring-boot:run
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```
