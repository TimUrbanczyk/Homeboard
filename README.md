# Homeboard

Monorepo mit

| Verzeichnis | Inhalt |
|---|---|
| `backend/` | Spring-Boot-Backend (Maven) |
| `frontend/` | React + Vite + TypeScript Dashboard |

## Entwicklung

```bash
# Backend (Port 8080)
cd backend && ./mvnw spring-boot:run

# Frontend (Port 5173, proxyt /api -> :8080)
cd frontend && npm install && npm run dev
```
