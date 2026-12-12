# Architecture

RouteMind AI is split into independently testable modules. The React/Vite frontend presents a dashboard and calls the FastAPI backend. The backend owns HTTP validation and later coordinates persistence, risk prediction, and routing through service interfaces. The ML module owns preprocessing, feature engineering, training, prediction, evaluation, and explanations. The routing module owns distance estimates, baseline vehicle routing, disruption scenarios, and recovery planning.

The initial dashboard uses local illustrative UI values and does not require PostgreSQL, a trained model, a map provider, or the routing module. No ML or routing algorithms are implemented in this starter.
