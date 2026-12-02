# Task 33 - MERN To-Do List
A simple full-stack task manager. See backend/README.md and frontend/README.md for both assignment parts.

## Local setup (two terminals)
Backend: `cd backend`, `npm install`, `copy .env.example .env` (Windows), `npm run dev`.
Frontend: `cd frontend`, `npm install`, `copy .env.example .env`, `npm run dev`.
On macOS/Linux use `cp` instead of `copy`. Start local MongoDB or configure an Atlas connection first.

## Deployment
Push this folder to GitHub without node_modules or .env files. On Render create a Node web service with root directory backend, build command npm install, start command npm start. Set MONGO_URI to your Atlas connection string and CLIENT_URL to the Netlify site origin. Configure Atlas network access for the hosting service. On Netlify create a site from the repository, base directory frontend, build command npm run build, publish directory dist. Set VITE_API_URL to your Render service URL followed by /api/tasks and redeploy. Update CLIENT_URL on Render after the Netlify URL is assigned. Never commit database credentials.

## Implementation notes
Potential integration challenges include CORS, stale search responses and database validation. The project addresses these with a configured frontend origin, request cancellation and schema validation. This is a shared single-list demo, not a multi-user authenticated service. Deployment and live database testing must be performed with your own hosting accounts and database.
