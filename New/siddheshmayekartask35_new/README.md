# Workout Budyyy

A MERN workout log for recording exercises, loads in kilograms, and reps. The React dashboard loads workouts newest first and uses Context with `useReducer` to update the list after a successful save or delete.

## Prerequisites

- Node.js 22.12 or newer and npm
- A MongoDB Atlas cluster and a database user with read and write access to the workout database
- Your IP address added to the Atlas project's Network Access list

## Run the backend

From the repository root:

```sh
cd backend
npm ci
```

Create `backend/.env`. Set `MONGO_URL` to your Atlas connection string, including the database name after the host. Keep `PORT=4000` unless you need a different port.

```sh
npm run dev
```

The API listens at `http://localhost:4000` after MongoDB connects. Keep your local `.env` out of Git.

## Run the frontend

In a second terminal, from the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. Vite forwards `/api` to the backend on port 4000. If you changed the backend port, set `WORKOUT_API_TARGET=http://localhost:<port>` in `frontend/.env.local` and restart Vite.

Run `npm run build` in `frontend` to generate the production bundle in `frontend/dist`. With the backend running, `npm run preview` serves that bundle locally.

## Deploy to Vercel

Deploy the frontend and backend as separate Vercel projects from the same Git repository.

| Setting | Frontend project | Backend project |
| --- | --- | --- |
| Root Directory | `New/siddheshmayekartask35_new/frontend` | `New/siddheshmayekartask35_new/backend` |
| Framework Preset | Vite | Express |
| Build Command | `npm run build` | Framework default |
| Output Directory | `dist` | Framework default |

Set `MONGO_URL` in the backend project's environment variables. Confirm the backend's `/api/workouts` endpoint returns JSON.

On a `.vercel.app` hostname, the frontend uses the API origin in `frontend/vercel.json`. To use a different backend, set `VITE_API_URL` to its HTTPS origin in the frontend project and redeploy. Update the rewrite destination to use the same backend for requests through the frontend domain.

Deploy the frontend from the branch containing these changes. On `sid_office`, select that branch as the Production Branch or promote its successful deployment to production. Open the deployed frontend and check that the workout history loads.

## API

| Method | Endpoint | Success | Result |
| --- | --- | --- | --- |
| GET | `/api/workouts` | `200` | Workouts sorted newest first |
| POST | `/api/workouts` | `201` | The created workout, including its ID and timestamps |
| DELETE | `/api/workouts/:id` | `200` | The deleted workout |

Send POST requests as JSON, for example `{"title":"Hamstrings","load":22.5,"reps":12}`. Title must contain text, load must be a number at least 0, and reps must be a positive whole number. Invalid input returns `400` with an `error` message and field errors for invalid workout data. Deleting a valid ID that does not exist returns `404`.
