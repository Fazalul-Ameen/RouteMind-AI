# RouteMind AI
### AI-Powered Logistics Decision Support for Delivery Risk Prediction, Route Optimization, and Disruption Recovery

RouteMind AI is a proposed logistics decision-support system designed to help logistics teams plan delivery routes, assess delivery risks, and respond to operational disruptions such as vehicle breakdowns.

The project combines machine-learning-based risk assessment with constraint-aware vehicle routing and recovery planning. Its central use case is to simulate a vehicle breakdown, identify affected unfinished deliveries, and evaluate alternative assignments using available vehicles while considering constraints such as vehicle capacity and delivery time windows.

> **Project status:** Under development. Features and technologies listed below describe the planned implementation unless explicitly marked as implemented.

## Problem Statement

Delivery operations can be disrupted by vehicle breakdowns, delays, capacity limitations, and time-sensitive orders. A route plan that works under normal conditions may no longer be suitable after a disruption. RouteMind AI aims to help logistics managers evaluate recovery options and understand the trade-offs between distance, estimated delays, risk, and operating-cost proxies.

## Planned Features

- **Route optimization:** Generate routes subject to vehicle-capacity and delivery-time-window constraints.
- **Delivery risk prediction:** Train machine-learning models to estimate delivery risk from relevant data.
- **Breakdown simulation:** Simulate a vehicle becoming unavailable and identify affected, unfinished deliveries.
- **Disruption recovery planning:** Reassign unfinished deliveries to available vehicles where a feasible plan exists.
- **Explainable predictions:** Use SHAP to help interpret the factors influencing model predictions.
- **Map-based visualization:** Display routes and compare the original plan with recovery alternatives.
- **Scenario evaluation:** Compare plans using metrics such as route distance, estimated delays, recovered deliveries, and cost proxies.

## Proposed Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite |
| Map visualization | Leaflet |
| Backend API | Python, FastAPI |
| Database | PostgreSQL |
| Vehicle routing optimization | Google OR-Tools |
| Road routing and distance estimates | OSRM |
| Machine learning | XGBoost, Random Forest |
| Model explainability | SHAP |
| Version control | Git, GitHub |

## How It Is Intended to Work

1. Load delivery orders, vehicle details, locations, demands, and delivery time windows.
2. Generate a baseline delivery plan.
3. Display planned routes and relevant delivery-risk estimates.
4. Simulate a vehicle breakdown.
5. Identify the affected unfinished deliveries and calculate feasible recovery alternatives.
6. Compare the baseline and recovery plans using defined operational metrics.

The system will report when no feasible recovery plan can be found rather than assuming every disruption can be resolved.

## Evaluation Plan

The prototype is intended to be evaluated using repeatable scenarios, including normal operations, vehicle breakdowns, tight delivery windows, limited spare capacity, and infeasible recovery cases.

Potential evaluation metrics include:

- Route distance and estimated travel time
- Number and proportion of deliveries completed within their time windows
- Number of deliveries recovered after a disruption
- Estimated operating-cost proxy
- Feasibility and optimization solve time
- Machine-learning metrics appropriate to the selected dataset and target, such as precision, recall, F1-score, ROC-AUC, and Brier score

Risk predictions and simulated outcomes are estimates. Improvements will only be claimed when supported by measured experimental results.

## Repository Structure

The structure below is a proposed layout and may change during development.

```text
RouteMind-AI/
├── frontend/          # React + Vite user interface
├── backend/           # FastAPI application
│   └── app/
├── optimizer/         # Route optimization and recovery logic
├── ml/                # Data preparation, model training and evaluation
├── data/
│   ├── sample/        # Small, non-sensitive sample data
│   └── schemas/       # Data format definitions
├── tests/             # Automated tests
├── docs/              # Design and project documentation
└── README.md
```

## Development Roadmap

- [ ] Finalize the project scope and shared data/API formats
- [ ] Prepare sample delivery and vehicle data
- [ ] Implement baseline vehicle routing with capacity and time-window constraints
- [ ] Build a vehicle-breakdown simulator
- [ ] Implement and test disruption recovery planning
- [ ] Audit candidate datasets and define a defensible prediction target
- [ ] Train and evaluate baseline machine-learning models
- [ ] Add explainability for supported model predictions
- [ ] Integrate the frontend, backend, optimizer, and ML components
- [ ] Evaluate baseline versus risk-aware recovery plans
- [ ] Document limitations, results, and reproducible setup instructions

## Data and Responsible Reporting

Candidate datasets will be reviewed for suitability, available features, geographic context, licensing, and permitted use before being included. If synthetic data is used for routing demonstrations, it will be clearly identified as synthetic. Results from different datasets or geographic contexts will not be presented as if they came from the same real-world operation.

Do not commit private customer information, API keys, credentials, or other sensitive data to the repository.

## Getting Started

The application setup instructions will be added as the frontend, backend, optimizer, and ML modules become available. At this stage, the project is under development, so a complete end-to-end installation may not yet be available.

## Team

RouteMind AI is being developed as a four-member final-year project. Team responsibilities cover machine learning and data, routing and optimization, backend and database development, and frontend visualization.

## License

This project is intended to use the MIT License. Add a `LICENSE` file containing the MIT License text before describing the repository as officially MIT-licensed.

---

**RouteMind AI — making logistics planning more adaptive, explainable, and disruption-aware.**
