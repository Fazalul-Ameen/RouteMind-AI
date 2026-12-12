# Module contracts

- **Frontend:** React pages and components; API requests are centralized in `frontend/src/api/client.js`. The initial view works when the API is unavailable.
- **Backend:** FastAPI routes validate and delegate to services. `GET /api/health` returns `{"status":"ok"}`. Do not place model or optimization logic in route handlers.
- **ML:** standalone Python package under `backend/ml`; future functions should accept tabular inputs and return validated predictions with documented feature names. No model is shipped yet.
- **Routing:** standalone Python package under `backend/routing`; future inputs/outputs belong in `data_models.py`, with feasibility and units explicit. No optimizer is shipped yet.
- **Data:** CSV headers in `data/sample/sample_orders.csv` are synthetic starter fields, not a finalized production schema.

Agree on schema changes as a team before integration; document breaking changes here.
