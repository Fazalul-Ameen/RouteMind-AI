# Testing strategy

- Backend: pytest and FastAPI `TestClient`; run `cd backend; py -m pytest`.
- Frontend: Vitest with jsdom and Testing Library; run `cd frontend; npm.cmd test` in PowerShell.
- Future ML and routing modules should have isolated unit tests for data validation, deterministic behavior, feasibility, and edge cases before integration.

Starter tests cover only the health response and landing dashboard rendering. No model quality or routing performance claims are made.
