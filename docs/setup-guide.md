# Setup guide

Requirements: Python 3.10+ and Node.js 20+ with npm. PostgreSQL/Docker are optional and unused by the starter app.

## Backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
py -m uvicorn app.main:app --reload
```

Open `http://127.0.0.1:8000/api/health` or `/docs`.

## Frontend

In another terminal:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

The landing dashboard renders without the backend. Set `VITE_API_BASE_URL` only when you want to change the API base URL; the default is `http://127.0.0.1:8000`.

## Optional database

Copy `.env.example` to `.env`, replace the local placeholder password, then run `docker compose up -d db`. The starter does not connect to this database.
