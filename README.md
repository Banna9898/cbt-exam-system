# CBT Project (FastAPI + React)

Files:
- backend/: FastAPI backend
- frontend/: React (Vite) frontend
- docker-compose.yml: for local one-command start (docker-compose up --build)
- render.yaml: basic Render setup for Docker deployment

Quick local run (requires Docker & docker-compose):
  docker-compose up --build

Default admin: admin@cbt.com / admin123

Notes:
- This is a starter implementation. It includes authentication, topics, exams, questions, attempts and a minimal frontend.
- You should set a stronger SECRET_KEY in backend/.env before deploying.
