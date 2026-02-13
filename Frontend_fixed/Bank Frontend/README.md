# FinBroker - User Dashboard

Enterprise-grade user dashboard UI for the FinBroker platform. Built with React, Vite, and Tailwind CSS using a modular component architecture and mock data ready for backend integration.

## Highlights
- Role-protected routes (user workspace)
- CIBIL score trend chart and breakdown
- Service, recommendations, and complaint tracking views
- Reusable dashboard components and clean folder structure

## Quick Start
```bash
npm install
npm run dev
```

## Project Structure
- `src/pages/user`: User-facing screens
- `src/components`: Reusable UI blocks (layout, common, dashboard)
- `src/data`: Mock data fixtures for API wiring
- `src/context`: Auth and role context
- `src/routes`: Route guards

## Notes
This UI uses mock data in `src/data/userDashboardData.js`. Replace these with API responses when backend endpoints are ready.
