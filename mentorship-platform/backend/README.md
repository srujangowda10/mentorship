# Mentorship Platform Backend (Spring Boot)

## Implemented Features
- JWT authentication
- Role-based logic (`MENTOR`, `STUDENT`)
- Session management APIs
- STOMP WebSocket for code sync, chat, and signaling
- PostgreSQL via Spring Data JPA

## API Endpoints
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/sessions/create` (mentor only logic in service)
- `POST /api/sessions/join`
- `POST /api/sessions/end`
- `GET /api/sessions/{id}`
- `GET /api/messages/{sessionId}`
- `GET /api/health`

## WebSocket
- Endpoint: `/ws` (SockJS enabled)
- App destinations:
  - `/app/code`
  - `/app/chat`
  - `/app/signal`
- Topic destinations:
  - `/topic/session/{sessionId}/code`
  - `/topic/session/{sessionId}/chat`
  - `/topic/session/{sessionId}/signal`

## Example Auth Payload
`POST /api/auth/signup`
```json
{
  "email": "mentor@example.com",
  "password": "password123",
  "role": "MENTOR"
}
```

`POST /api/auth/login`
```json
{
  "email": "mentor@example.com",
  "password": "password123"
}
```

## Run
1. Create PostgreSQL DB named `mentorship`
2. Update `src/main/resources/application.yml` or set env vars from `.env.example`
3. Run:
```bash
mvn spring-boot:run
```

## Notes
- This is a strong starter architecture for your 2-week roadmap.
- Next step is frontend integration (Next.js + STOMP + Monaco + WebRTC).
